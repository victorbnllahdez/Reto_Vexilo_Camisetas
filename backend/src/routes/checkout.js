const express = require("express");
const Stripe = require("stripe");
const { prisma } = require("../lib/prisma");
const { asyncHandler } = require("../middleware/asyncHandler");
const { httpError } = require("../utils/httpError");
const { serializeOrder } = require("../utils/serializers");
const { sendOrderConfirmation } = require("../services/email");
const { optionalAuth } = require("../middleware/auth");

const router = express.Router();
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

function orderNumber() {
  return `WA-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function originFromRequest(req) {
  return process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
}

function normalizeMaterial(value) {
  if (value === "DRYFITPRO" || value === "dryfit_professional") return "DRYFITPRO";
  if (value === "COTTON_PREMIUM" || value === "cotton_premium") return "COTTON_PREMIUM";
  return "POLYESTER";
}

function normalizeSize(value) {
  return value === "3XL" ? "XXXL" : String(value || "M").toUpperCase();
}

function normalizeCartItem(item) {
  const quantity = Math.max(1, Math.min(50, Number(item.quantity || 1)));
  const unitPrice = Math.max(1, Number(item.unitPrice || item.price_per_unit || 35));
  return {
    countryCode: String(item.countryCode || item.country_code || "ARG").toUpperCase(),
    designName: String(item.designName || item.name || "Custom World Cup Kit").slice(0, 80),
    designData: item.designData || item.design_data || {},
    previewUrl: item.previewUrl || item.preview_url || null,
    size: normalizeSize(item.size),
    material: normalizeMaterial(item.material),
    quantity,
    unitPrice,
  };
}

async function createOrderFromCart({ cart, customer, shippingAddress, status = "PROCESSING", userId = null }) {
  const items = cart.map(normalizeCartItem);
  if (!items.length) throw httpError(400, "Cart must contain at least one item.");
  return prisma.$transaction(async (tx) => {
    const designs = await Promise.all(
      items.map((item) =>
        tx.design.create({
          data: {
            userId,
            countryCode: item.countryCode,
            designData: item.designData,
            previewUrl: item.previewUrl,
            isPublic: false,
            name: item.designName,
            style: item.designData?.style,
            aiGenerated: Boolean(item.designData?.aiGenerated ?? true),
          },
        })
      )
    );
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const shipping = subtotal > 120 ? 0 : 8.9;
    return tx.order.create({
      data: {
        orderNumber: orderNumber(),
        userId,
        status,
        subtotal,
        shipping,
        total: subtotal + shipping,
        shippingAddress: {
          name: customer?.name || shippingAddress?.name || "Guest Customer",
          email: customer?.email || shippingAddress?.email,
          line1: shippingAddress?.line1 || "Pending checkout address",
          city: shippingAddress?.city || "",
          postal_code: shippingAddress?.postal_code || "",
          country: shippingAddress?.country || "ES",
        },
        items: {
          create: items.map((item, index) => ({
            designId: designs[index].id,
            quantity: item.quantity,
            size: item.size,
            material: item.material,
            unitPrice: item.unitPrice,
            total: item.unitPrice * item.quantity,
          })),
        },
      },
      include: { items: { include: { design: true } } },
    });
  });
}

async function awardLoyaltyPoints(order) {
  if (!order.userId) return 0;
  const points = Math.floor(order.total);
  await prisma.user.update({
    where: { id: order.userId },
    data: { loyaltyPoints: { increment: points } },
  });
  return points;
}

router.get("/config", (_req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || null,
    stripeReady: Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PUBLISHABLE_KEY),
  });
});

router.post(
  "/create-session",
  optionalAuth,
  asyncHandler(async (req, res) => {
    const { cart = [], customer = {}, shippingAddress = {} } = req.body;
    const userId = req.user?.id || null;
    const order = await createOrderFromCart({ cart, customer, shippingAddress, userId });
    if (!stripe || !process.env.STRIPE_PUBLISHABLE_KEY) {
      const paidOrder = await prisma.order.update({
        where: { id: order.id },
        data: { status: "PROCESSING", paymentIntentId: `demo_${order.id}` },
        include: { items: { include: { design: true } } },
      });
      const email = await sendOrderConfirmation(paidOrder, customer);
      const pointsEarned = await awardLoyaltyPoints(paidOrder);
      res.json({ mode: "demo", order: serializeOrder(paidOrder), email, pointsEarned });
      return;
    }

    const origin = originFromRequest(req);
    const normalizedItems = cart.map(normalizeCartItem);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customer.email || undefined,
      billing_address_collection: "auto",
      shipping_address_collection: { allowed_countries: ["ES", "US", "FR", "DE", "IT", "PT", "GB", "NL", "BE"] },
      line_items: normalizedItems.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: "eur",
          unit_amount: Math.round(item.unitPrice * 100),
          product_data: { name: item.designName, description: `${item.size} · ${item.material}` },
        },
      })),
      metadata: { order_id: order.id },
      success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${origin}/checkout?checkout=cancelled&order_id=${order.id}`,
    });
    await prisma.order.update({ where: { id: order.id }, data: { paymentIntentId: session.id } });
    res.json({ mode: "stripe", sessionId: session.id, url: session.url, publishableKey: process.env.STRIPE_PUBLISHABLE_KEY, orderId: order.id });
  })
);

router.post(
  "/confirm",
  asyncHandler(async (req, res) => {
    const { sessionId, orderId } = req.body;
    if (!orderId && !sessionId) throw httpError(400, "orderId or sessionId is required.");
    let resolvedOrderId = orderId;
    let paymentIntentId = sessionId || null;
    if (stripe && sessionId && !String(sessionId).startsWith("demo_")) {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== "paid") throw httpError(402, "Checkout session is not paid yet.");
      resolvedOrderId = session.metadata?.order_id || orderId;
      paymentIntentId = session.payment_intent || session.id;
    }
    const order = await prisma.order.update({
      where: { id: resolvedOrderId },
      data: { status: "PROCESSING", paymentIntentId },
      include: { items: { include: { design: true } } },
    });
    const email = await sendOrderConfirmation(order, order.shippingAddress);
    const pointsEarned = await awardLoyaltyPoints(order);
    res.json({ order: serializeOrder(order), email, pointsEarned });
  })
);

module.exports = { checkoutRouter: router };

const express = require("express");
const { prisma } = require("../lib/prisma");
const { asyncHandler } = require("../middleware/asyncHandler");
const { requireAuth } = require("../middleware/auth");
const { httpError } = require("../utils/httpError");
const { serializeOrder } = require("../utils/serializers");

const router = express.Router();

function orderNumber() {
  return `WA-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

router.get(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const take = Math.min(Number(req.query.limit || 50), 100);
    const skip = Number(req.query.offset || 0);
    const where = req.user.role === "ADMIN" ? {} : { userId: req.user.id };
    if (req.query.status) where.status = String(req.query.status);
    const orders = await prisma.order.findMany({
      where,
      take,
      skip,
      include: { user: { select: { id: true, name: true, email: true } }, items: { include: { design: true } }, reviews: true },
      orderBy: { createdAt: "desc" },
    });
    res.json({ data: orders.map(serializeOrder) });
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { shippingAddress, items, shipping = 0, notes } = req.body;
    if (!shippingAddress || !Array.isArray(items) || items.length === 0) {
      throw httpError(400, "shippingAddress and at least one order item are required.");
    }
    const subtotal = items.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.quantity), 0);
    const order = await prisma.order.create({
      data: {
        orderNumber: orderNumber(),
        userId: req.user.id,
        shippingAddress,
        subtotal,
        shipping,
        total: subtotal + Number(shipping),
        notes,
        items: {
          create: items.map((item) => ({
            designId: item.designId,
            quantity: Number(item.quantity),
            size: item.size,
            material: item.material,
            unitPrice: Number(item.unitPrice),
            total: Number(item.unitPrice) * Number(item.quantity),
          })),
        },
      },
      include: { items: { include: { design: true } } },
    });
    res.status(201).json({ data: serializeOrder(order) });
  })
);

router.get(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const order = await prisma.order.findUniqueOrThrow({
      where: { id: req.params.id },
      include: { user: { select: { id: true, name: true, email: true } }, items: { include: { design: true } }, reviews: true },
    });
    if (order.userId !== req.user.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot view this order.");
    res.json({ data: serializeOrder(order) });
  })
);

router.patch(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const allowed = ["status", "shippingAddress", "paymentIntentId", "trackingNumber", "trackingUrl", "notes"];
    const data = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (req.user.role !== "ADMIN") delete data.status;
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data,
      include: { items: { include: { design: true } } },
    });
    res.json({ data: serializeOrder(order) });
  })
);

module.exports = { ordersRouter: router };

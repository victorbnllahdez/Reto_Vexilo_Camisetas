const express = require("express");
const { prisma } = require("../lib/prisma");
const { asyncHandler } = require("../middleware/asyncHandler");
const { requireAuth } = require("../middleware/auth");
const { httpError } = require("../utils/httpError");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const take = Math.min(Number(req.query.limit || 50), 100);
    const skip = Number(req.query.offset || 0);
    const where = {};
    if (req.query.userId) where.userId = String(req.query.userId);
    if (req.query.countryCode) where.countryCode = String(req.query.countryCode).toUpperCase();
    if (req.query.isPublic !== undefined) where.isPublic = req.query.isPublic === "true";
    const designs = await prisma.design.findMany({
      where,
      take,
      skip,
      include: { country: true, user: { select: { id: true, name: true, avatarUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json({ data: designs });
  })
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { countryCode, designData, previewUrl, isPublic = false, name, style, aiGenerated = true } = req.body;
    if (!countryCode || !designData || !name) throw httpError(400, "countryCode, designData, and name are required.");
    const design = await prisma.design.create({
      data: {
        userId: req.user.id,
        countryCode: String(countryCode).toUpperCase(),
        designData,
        previewUrl,
        isPublic,
        name,
        style,
        aiGenerated,
      },
    });
    res.status(201).json({ data: design });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const design = await prisma.design.findUniqueOrThrow({
      where: { id: req.params.id },
      include: { country: true, user: { select: { id: true, name: true, avatarUrl: true } } },
    });
    res.json({ data: design });
  })
);

router.patch(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const existing = await prisma.design.findUniqueOrThrow({ where: { id: req.params.id } });
    if (existing.userId !== req.user.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot edit this design.");
    const allowed = ["countryCode", "designData", "previewUrl", "isPublic", "isBought", "name", "style", "aiGenerated"];
    const data = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (data.countryCode) data.countryCode = String(data.countryCode).toUpperCase();
    const design = await prisma.design.update({ where: { id: req.params.id }, data });
    res.json({ data: design });
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const existing = await prisma.design.findUniqueOrThrow({
      where: { id: req.params.id },
      include: { orderItems: { take: 1 } },
    });
    if (existing.userId !== req.user.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot delete this design.");
    if (existing.orderItems.length > 0) throw httpError(409, "Este diseño está vinculado a un pedido y no puede eliminarse.");
    await prisma.design.delete({ where: { id: req.params.id } });
    res.status(204).send();
  })
);

module.exports = { designsRouter: router };

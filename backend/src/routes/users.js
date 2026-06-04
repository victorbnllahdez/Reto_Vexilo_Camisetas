const express = require("express");
const bcrypt = require("bcryptjs");
const { prisma } = require("../lib/prisma");
const { asyncHandler } = require("../middleware/asyncHandler");
const { requireAuth } = require("../middleware/auth");
const { httpError } = require("../utils/httpError");
const { publicUser } = require("../utils/serializers");

const router = express.Router();

router.get(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user.role !== "ADMIN") throw httpError(403, "Admin role required.");
    const take = Math.min(Number(req.query.limit || 50), 100);
    const skip = Number(req.query.offset || 0);
    const users = await prisma.user.findMany({ take, skip, orderBy: { createdAt: "desc" } });
    res.json({ data: users.map(publicUser) });
  })
);

router.get(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user.id !== req.params.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot view this user.");
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: req.params.id },
      include: {
        designs: { orderBy: { createdAt: "desc" }, take: 10 },
        orders: { orderBy: { createdAt: "desc" }, take: 10 },
      },
    });
    res.json({ data: publicUser(user) });
  })
);

router.patch(
  "/:id/password",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user.id !== req.params.id && req.user.role !== "ADMIN")
      throw httpError(403, "You cannot change this password.");
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      throw httpError(400, "currentPassword and newPassword are required.");
    if (newPassword.length < 8)
      throw httpError(400, "New password must be at least 8 characters.");
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.params.id } });
    const bcrypt = require("bcryptjs");
    const valid = await bcrypt.compare(currentPassword, user.passwordHash || "");
    if (!valid) throw httpError(401, "Current password is incorrect.");
    const updated = await prisma.user.update({
      where: { id: req.params.id },
      data: { passwordHash: await bcrypt.hash(newPassword, 12) },
    });
    res.json({ data: publicUser(updated) });
  })
);

router.patch(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user.id !== req.params.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot update this user.");
    const allowed = ["email", "password", "name", "lastName", "avatarUrl", "loyaltyPoints"];
    const data = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (data.password) {
      data.passwordHash = await bcrypt.hash(data.password, 12);
      delete data.password;
    }
    const user = await prisma.user.update({ where: { id: req.params.id }, data });
    res.json({ data: publicUser(user) });
  })
);

router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user.id !== req.params.id && req.user.role !== "ADMIN") throw httpError(403, "You cannot delete this user.");
    await prisma.user.delete({ where: { id: req.params.id } });
    res.status(204).send();
  })
);

module.exports = { usersRouter: router };

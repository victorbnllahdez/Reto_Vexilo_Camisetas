const jwt = require("jsonwebtoken");
const { prisma } = require("../lib/prisma");
const { httpError } = require("../utils/httpError");

function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

async function requireAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) throw httpError(401, "Authentication required.");
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await prisma.user.findUniqueOrThrow({ where: { id: payload.sub } });
    next();
  } catch (error) {
    next(httpError(401, "Invalid or expired token."));
  }
}

async function optionalAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (token) {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await prisma.user.findUnique({ where: { id: payload.sub } });
    }
  } catch {}
  next();
}

module.exports = { requireAuth, optionalAuth, signToken };

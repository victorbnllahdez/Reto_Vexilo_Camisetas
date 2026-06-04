const crypto = require("node:crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const { prisma } = require("../lib/prisma");
const { asyncHandler } = require("../middleware/asyncHandler");
const { requireAuth, signToken } = require("../middleware/auth");
const { httpError } = require("../utils/httpError");
const { publicUser } = require("../utils/serializers");

const router = express.Router();

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL,
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          if (!email) return done(new Error("Google account has no email."));
          const user = await prisma.user.upsert({
            where: { email },
            update: { googleId: profile.id, avatarUrl: profile.photos?.[0]?.value },
            create: {
              email,
              googleId: profile.id,
              name: profile.name?.givenName || profile.displayName || "Google User",
              lastName: profile.name?.familyName,
              avatarUrl: profile.photos?.[0]?.value,
            },
          });
          done(null, user);
        } catch (error) {
          done(error);
        }
      }
    )
  );
}

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { email, password, name, lastName } = req.body;
    if (!email || !password || !name) throw httpError(400, "Email, password, and name are required.");
    if (String(password).length < 8) throw httpError(400, "Password must be at least 8 characters.");

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email: String(email).toLowerCase(), passwordHash, name, lastName },
    });

    console.log(`[email:welcome] Welcome email queued for ${email}`);
    res.status(201).json({ user: publicUser(user), token: signToken(user) });
  })
);

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email: String(email || "").toLowerCase() } });
    if (!user?.passwordHash) throw httpError(401, "Invalid email or password.");
    const valid = await bcrypt.compare(password || "", user.passwordHash);
    if (!valid) throw httpError(401, "Invalid email or password.");
    res.json({ user: publicUser(user), token: signToken(user) });
  })
);

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

router.post(
  "/password/request",
  asyncHandler(async (req, res) => {
    const { email } = req.body;
    const token = crypto.randomBytes(24).toString("hex");
    const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000);
    await prisma.user.updateMany({
      where: { email: String(email || "").toLowerCase() },
      data: { resetPasswordToken: token, resetTokenExpires },
    });
    console.log(`[password-reset] token for ${email}: ${token}`);
    res.json({ message: "If the email exists, a reset token has been sent." });
  })
);

router.post(
  "/password/reset",
  asyncHandler(async (req, res) => {
    const { email, token, password } = req.body;
    const user = await prisma.user.findFirst({
      where: {
        email: String(email || "").toLowerCase(),
        resetPasswordToken: token,
        resetTokenExpires: { gt: new Date() },
      },
    });
    if (!user) throw httpError(400, "Invalid or expired reset token.");
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash, resetPasswordToken: null, resetTokenExpires: null },
    });
    res.json({ message: "Password updated." });
  })
);

router.get("/google", (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID) {
    res.status(501).json({ message: "Google OAuth is not configured." });
    return;
  }
  passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/login", session: false }),
  (req, res) => {
    const token = signToken(req.user);
    res.redirect(`/dashboard?token=${token}`);
  }
);

module.exports = { authRouter: router };

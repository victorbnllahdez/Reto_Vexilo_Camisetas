const express = require("express");
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const { asyncHandler } = require("../middleware/asyncHandler");
const { requireAuth } = require("../middleware/auth");
const { httpError } = require("../utils/httpError");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024 } });

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

router.post(
  "/image",
  requireAuth,
  upload.single("image"),
  asyncHandler(async (req, res) => {
    if (!req.file) throw httpError(400, "Image file is required.");
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      res.json({ url: `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`, mode: "demo" });
      return;
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: "world-atelier" }, (error, payload) => {
        if (error) reject(error);
        else resolve(payload);
      });
      stream.end(req.file.buffer);
    });

    res.json({ url: result.secure_url, publicId: result.public_id });
  })
);

module.exports = { uploadsRouter: router };

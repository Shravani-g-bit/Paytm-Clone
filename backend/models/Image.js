const express = require("express");
const router = express.Router();
const Image = require("../models/Image");

// POST /api/v1/images
router.post("/", async (req, res) => {
  try {
    const { url, public_id } = req.body;

    if (!url || !public_id) {
      return res.status(400).json({ message: "Missing image data" });
    }

    const newImage = new Image({ url, public_id });
    await newImage.save();

    res.status(201).json({ message: "Image saved", image: newImage });
  } catch (err) {
    console.error("Error saving image:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

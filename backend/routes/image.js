const express = require("express");
const router = express.Router();
const Image = require("../models/Image");

// Save a new image
router.post("/", async (req, res) => {
  const { url, tag } = req.body;
  if (!url || !tag) return res.status(400).json({ error: "Missing url or tag" });

  const image = new Image({ url, tag });
  await image.save();
  res.status(201).json(image);
});

// Get images by tag
router.get("/:tag", async (req, res) => {
  const tag = req.params.tag;
  const images = await Image.find({ tag });
  res.json(images);
});

module.exports = router;

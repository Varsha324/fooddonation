const express = require("express");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary.js");
const UploadModel = require("../database/uploadModel.js");
const axios = require("axios");

const router = express.Router();

// Cloudinary Storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "food_dataset",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage });

// 📌 Upload image → classify with Flask → save result in MongoDB
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const imageUrl = req.file?.path || req.file?.secure_url;
    if (!imageUrl) {
      return res.status(400).json({ success: false, error: "Image upload failed" });
    }

    // Send Cloudinary URL to Flask ML API
    const aiResponse = await axios.post("http://localhost:5001/predict-url", {
      url: imageUrl,
    });

    const { prediction, confidence } = aiResponse.data;

    // Save result in MongoDB
    const newUpload = new UploadModel({
      imageUrl,
      prediction,
      confidence,
      uploadedAt: new Date(),
    });

    await newUpload.save();

    res.json({
      success: true,
      message: "Image uploaded & classified successfully!",
      cloudinary_url: imageUrl,
      prediction,
      confidence,
      db_entry: newUpload,
    });
  } catch (error) {
    console.error("Upload Error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 📌 Fetch all classified food items
router.get("/", async (req, res) => {
  try {
    const uploads = await UploadModel.find().sort({ uploadedAt: -1 });
    res.json(uploads);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;

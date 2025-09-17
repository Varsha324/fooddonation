// database/uploadModel.js
const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  prediction: { type: String, required: true },   // fresh/spoiled
  confidence: { type: Number, required: true },   // probability
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Upload", uploadSchema);

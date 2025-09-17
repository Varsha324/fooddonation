const asyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const Donation = require("../database/registerationdb");
const cloudinary = require("cloudinary").v2;
const axios = require("axios");

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 📌 Get all donations (no change needed)
const getRegisterations = asyncHandler(async (req, res) => {
  const donations = await Donation.find().sort({ createdAt: -1 });
  res.status(200).json(donations);
});

// 📌 Get user-specific donations (no change needed)
const getRegisteration = asyncHandler(async (req, res) => {
  const userId = req.user.id; // ✅ renamed from id to userId for clarity
  const donation = await Donation.find({ user_id: userId });
  if (!donation || donation.length === 0) {
    res.status(404);
    throw new Error("No donations found for this user");
  }
  res.status(200).json(donation);
});

// 📌 Create donation (no change needed)
const createRegisteration = asyncHandler(async (req, res) => {
  const {
    name,
    contactNumber,
    email,
    foodType,
    pincode,
    district,
    foodCategory,
    consistency,
    quantityKg,
    expiryDate,
  } = req.body;

  if (
    !name ||
    !contactNumber ||
    !email ||
    !foodType ||
    !pincode ||
    !district ||
    !foodCategory ||
    !consistency ||
    !quantityKg ||
    !expiryDate
  ) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  if (!req.file) {
    res.status(400);
    throw new Error("Image is required");
  }

  const uploadResult = await cloudinary.uploader.upload(req.file.path, {
    folder: "donations",
  });

  // AI prediction
  let prediction, confidence;
  try {
    const aiResponse = await axios.post("http://localhost:5001/predict-url", {
      url: uploadResult.secure_url,
    });
    prediction = aiResponse.data.prediction;
    confidence = aiResponse.data.confidence;
  } catch (error) {
    console.error("AI prediction failed:", error.message);
  }

  const donation = await Donation.create({
    user_id: req.user.id,
    name,
    contactNumber,
    email,
    foodType,
    pincode,
    district,
    foodCategory,
    consistency,
    quantityKg,
    expiryDate,
    imageUrl: uploadResult.secure_url,
    imageId: uploadResult.public_id,
    prediction,
    confidence,
    status: "Pending",
  });

  res.status(201).json(donation);
});

// 📌 Update donation
const updateRegisteration = asyncHandler(async (req, res) => {
  const { donationId } = req.params; // ✅ changed from id → donationId

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    res.status(400);
    throw new Error("Invalid donation ID format");
  }

  const donation = await Donation.findById(donationId); // ✅ changed id → donationId
  if (!donation) {
    res.status(404);
    throw new Error("Donation not found");
  }

  if (req.file) {
    if (donation.imageId) await cloudinary.uploader.destroy(donation.imageId);

    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "donations",
    });

    req.body.imageUrl = uploadResult.secure_url;
    req.body.imageId = uploadResult.public_id;

    try {
      const aiResponse = await axios.post("http://localhost:5001/predict-url", {
        url: uploadResult.secure_url,
      });
      req.body.prediction = aiResponse.data.prediction;
      req.body.confidence = aiResponse.data.confidence;
    } catch (error) {
      console.error("AI prediction failed:", error.message);
    }
  }

  const updatedDonation = await Donation.findByIdAndUpdate(donationId, req.body, { // ✅ id → donationId
    new: true,
  });

  res.status(200).json(updatedDonation);
});

// 📌 Delete donation
const deleteRegisteration = asyncHandler(async (req, res) => {
  const { donationId } = req.params; // ✅ changed

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    res.status(400);
    throw new Error("Invalid donation ID format");
  }

  const donation = await Donation.findById(donationId); // ✅ changed
  if (!donation) {
    res.status(404);
    throw new Error("Donation not found");
  }

  if (donation.imageId) await cloudinary.uploader.destroy(donation.imageId);

  await donation.deleteOne();
  res.status(200).json({ message: "Donation removed successfully" });
});

// 📌 Get donation by ID
const getDonationById = asyncHandler(async (req, res) => {
  const { donationId } = req.params; // ✅ changed

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    res.status(400);
    throw new Error("Invalid donation ID format");
  }

  const donation = await Donation.findById(donationId); // ✅ changed
  if (!donation) {
    res.status(404);
    throw new Error("Donation not found");
  }

  res.status(200).json(donation);
});

// 📌 Approve / Reject donation + assign volunteer
const updateDonationStatus = asyncHandler(async (req, res) => {
  const { donationId } = req.params; // ✅ changed
  const { status, volunteer } = req.body;

  if (!mongoose.Types.ObjectId.isValid(donationId)) {
    res.status(400);
    throw new Error("Invalid donation ID format");
  }

  const donation = await Donation.findById(donationId); // ✅ changed
  if (!donation) {
    res.status(404);
    throw new Error("Donation not found");
  }

  donation.status = status || donation.status;
  if (volunteer) donation.assignedVolunteer = volunteer;

  const updatedDonation = await donation.save();
  res.status(200).json(updatedDonation);
});

module.exports = {
  getRegisterations,
  getRegisteration,
  createRegisteration,
  updateRegisteration,
  deleteRegisteration,
  getDonationById,
  updateDonationStatus,
};
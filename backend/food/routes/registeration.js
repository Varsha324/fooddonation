const express = require("express");
const {
  getRegisterations,
  getRegisteration,
  getDonationById,          // <-- import new handler
  createRegisteration,
  updateRegisteration,
  deleteRegisteration,
} = require("../controller/registerationController");

const multer = require("multer");
const router = express.Router();
const validateToken = require("../middleware/validateTokenHandler"); // import middleware

// Multer setup: files go to /uploads temporarily before Cloudinary
const upload = multer({ dest: "uploads/" });

// 📌 GET all donations (admin)
router.get("/",validateToken, getRegisterations);

// 📌 GET donations of logged-in user
router.get("/user/:userId", validateToken, getRegisteration);

// 📌 GET single donation by id (used in "View")
router.get("/:donationId",validateToken,  getDonationById);

// 📌 CREATE donation (with image + body fields)
router.post("/",validateToken, upload.single("image"), createRegisteration);

// 📌 UPDATE donation (replace image if new one uploaded)
router.put("/:donationId",validateToken, upload.single("image"), updateRegisteration);

// 📌 DELETE donation
router.delete("/:donationId",validateToken, deleteRegisteration);

module.exports = router;

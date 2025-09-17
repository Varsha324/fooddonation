const mongoose = require("mongoose");

const donationSchema = mongoose.Schema({
  user_id:
    {
          type:mongoose.Schema.Types.ObjectId,
          required:true,
          ref:"User"
    },
  name: {
    type: String,
    required: [true, "Please enter the name"],
  },
  contactNumber: {
    type: Number,
    required: [true, "Please enter the number"],
  },
  email: {
    type: String,
    required: [true, "Please enter the email address"],
  },
  foodType: {
    type: String,
    required: [true, "Please enter the foodtype"],
  },
  pincode: {
    type: Number,
    required: [true, "Please enter the pincode"],
  },
  district: {
    type: String,
    required: [true, "Please enter the district"],
  },
  foodCategory: {
    type: String,
    required: [true, "Please enter the foodCategory"],
  },
  consistency: {
    type: String,
    required: [true, "Please enter the consistency"],
  },
  quantityKg: {
    type: Number,
    required: [true, "Please enter the quantityKg"],
  },
  expiryDate: {
    type: Date,
    required: [true, "Please enter the expiryDate"],
  },
   status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },
  volunteers: {
    type: [String],
    enum: ['Arun', 'Priya', 'Kavin','Sita',],
    required: true,
  },


  // ✅ Cloudinary fields
  imageUrl: {
    type: String, // Cloudinary secure_url
    required: [true, "Image is required"],
  },
  imageId: {
    type: String, // Cloudinary public_id
  },
 
  // Optional link to AI classification (not required for saving donation)
  prediction: { type: String },  
  confidence: { type: Number },


});

module.exports = mongoose.model("Donation", donationSchema);

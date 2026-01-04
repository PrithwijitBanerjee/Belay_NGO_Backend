const mongoose = require("mongoose");
const Campaign = require("./Campaign");

const UserPaymentSchema = mongoose.Schema({
  campaignId: { type: mongoose.Schema.ObjectId, ref: "Campaign" },
  orderId: { type: String, required: true },
  paymentId: { type: String, default: "" },
  razorpaySignature: { type: String, default: "" },
  fullName: {
    type: String,
    default: "",
  },
  email: {
    type: String,
    default: "",
  },
  phoneNumber: {
    type: String,
    default: "",
  },
  pan: {
    type: String,
    default: "",
  },
  aadhaar: {
    type: String,
    default: "",
  },
  address: {
    type: String,
    default: "",
  },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  status: {
    type: String,
    enum: ["created", "authorized", "captured", "refunded", "failed"],
    default: "created",
  },
  paymentMethod: { type: String, default: "" },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
  updatedOn: {
    type: Date,
  },
});

module.exports = mongoose.model("UserPayment", UserPaymentSchema);

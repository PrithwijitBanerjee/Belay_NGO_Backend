const mongoose = require("mongoose");

const FaqSchema = mongoose.Schema({
  question: { type: String, default: "" },
  answer: { type: String, default: "" },
  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  createdOn: {
    type: Date,
  },
  updatedOn: {
    type: Date,
  },
});

module.exports = mongoose.model("FAQ", FaqSchema);

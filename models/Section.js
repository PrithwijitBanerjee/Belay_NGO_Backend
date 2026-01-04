const mongoose = require("mongoose");

const SectionSchema = mongoose.Schema({
  heading: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  photo: {
    type: String,
    default: "",
  },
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

module.exports = mongoose.model("Section", SectionSchema);

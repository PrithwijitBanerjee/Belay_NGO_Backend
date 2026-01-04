const mongoose = require("mongoose");

const SubHeadingSchema = mongoose.Schema({
  logo: {
    type: String,
    default: "",
  },
  heading: {
    type: String,
    default: "",
  },
  subHeading: {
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

module.exports = mongoose.model("SubHeading", SubHeadingSchema);

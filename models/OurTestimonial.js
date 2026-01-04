const mongoose = require("mongoose");

const OurTestimonialSchema = mongoose.Schema({
  mainHeading: { type: String, default: "" },
  subHeading: { type: String, default: "" },
  lastHeading: { type: String, default: "" },
  descp: { type: String, default: "" },
});

module.exports = mongoose.model("OurTestimonial", OurTestimonialSchema);

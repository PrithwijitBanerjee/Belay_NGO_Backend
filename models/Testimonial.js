const mongoose = require("mongoose");

const TestimonialSchema = mongoose.Schema({
  image: { type: String, default: "" },
  name: { type: String, default: "" },
  designation: { type: String, default: "" },
  descp: { type: String, default: "" },
});

module.exports = mongoose.model("Testimonial", TestimonialSchema);

const Testimonial = require("../../models/Testimonial");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Get All Testimonials
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find();

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Testimonials retrieved successfully",
      data: testimonials,
    });
  } catch (err) {
    const errors = DBerror(err);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

module.exports = {
  getTestimonials,
};

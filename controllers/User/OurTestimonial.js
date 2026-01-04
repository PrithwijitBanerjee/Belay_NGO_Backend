const OurTestimonial = require("../../models/OurTestimonial");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Get OurTestimonial
const getOurTestimonial = async (req, res) => {
  try {
    const data = await OurTestimonial.findOne();

    if (!data) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "No data found",
      });
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "OurTestimonial retrieved successfully",
      data: data,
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
  getOurTestimonial,
};

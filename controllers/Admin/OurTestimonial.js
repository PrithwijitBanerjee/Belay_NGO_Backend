const OurTestimonial = require("../../models/OurTestimonial");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Create or Update OurTestimonial
const addEditOurTestimonial = async (req, res) => {
  try {
    const { mainHeading, subHeading, lastHeading, descp } = req.body;

    const existingData = await OurTestimonial.findOne();

    let result;
    if (existingData) {
      result = await OurTestimonial.findByIdAndUpdate(
        existingData._id,
        { $set: { mainHeading, subHeading, lastHeading, descp } },
        { new: true }
      );
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "OurTestimonial updated successfully",
        data: result,
      });
    } else {
      result = new OurTestimonial({
        mainHeading,
        subHeading,
        lastHeading,
        descp,
      });
      await result.save();
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "OurTestimonial created successfully",
        data: result,
      });
    }
  } catch (err) {
    const errors = DBerror(err);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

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

// Delete OurTestimonial
const deleteOurTestimonial = async (req, res) => {
  try {
    const data = await OurTestimonial.findOne();

    if (!data) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "No data found to delete",
      });
    }

    await OurTestimonial.findByIdAndDelete(data._id);

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "OurTestimonial deleted successfully",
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
  addEditOurTestimonial,
  getOurTestimonial,
  deleteOurTestimonial,
};

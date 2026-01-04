const mongoose = require("mongoose");
const Testimonial = require("../../models/Testimonial");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Add Testimonial
const addTestimonial = async (req, res) => {
  try {
    const { image, name, designation, descp } = req.body;

    const testimonialData = new Testimonial({
      image,
      name,
      designation,
      descp,
    });

    const savedData = await testimonialData.save();

    if (savedData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Testimonial added successfully",
        data: savedData,
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to add testimonial",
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

// Get All Testimonials
const viewTestimonials = async (req, res) => {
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

// Update Testimonial
const editTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findById(id);
    if (!testimonial) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Testimonial not found",
      });
    }

    const updatedTestimonial = await Testimonial.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Testimonial updated successfully",
      data: updatedTestimonial,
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

// Delete Testimonial
const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    const testimonial = await Testimonial.findById(id);
    if (!testimonial) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Testimonial not found",
      });
    }

    await Testimonial.findByIdAndDelete(id);

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Testimonial deleted successfully",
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
  addTestimonial,
  viewTestimonials,
  editTestimonial,
  deleteTestimonial,
};

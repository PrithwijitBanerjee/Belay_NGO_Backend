var mongoose = require("mongoose");
const ContactUs = require("../../models/ContactUs");
const ResponseCode = require("../../ResponseCode/responce");

const addContactUs = async (req, res) => {
  try {
    if (!req.body.fullName) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "fullName is required",
      });
    }
    if (!req.body.email) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "email is required",
      });
    }
    if (!req.body.subject) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "subject is required",
      });
    }
    if (!req.body.message) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "message is required",
      });
    }

    let ContactUsData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new ContactUs(ContactUsData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "ContactUs added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: true,
        message: "Failed to save ContactUs. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      //   error: errors,
    });
  }
};

module.exports = {
  addContactUs,
};

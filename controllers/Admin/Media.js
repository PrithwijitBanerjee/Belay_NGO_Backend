const mongoose = require("mongoose");
const Media = require("../../models/Media");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Add Media
const addMedia = async (req, res) => {
  try {
    const { title, media } = req.body;

    const mediaData = new Media({
      title,
      media,
    });

    const savedData = await mediaData.save();

    if (savedData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Media added successfully",
        data: savedData,
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to add media",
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

// Get All Media
const viewMedia = async (req, res) => {
  try {
    const mediaList = await Media.find();

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Media retrieved successfully",
      data: mediaList,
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

// Update Media
const editMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);
    if (!media) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Media not found",
      });
    }

    const updatedMedia = await Media.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Media updated successfully",
      data: updatedMedia,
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

// Delete Media
const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);
    if (!media) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Media not found",
      });
    }

    await Media.findByIdAndDelete(id);

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Media deleted successfully",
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
  addMedia,
  viewMedia,
  editMedia,
  deleteMedia,
};

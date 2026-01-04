const Media = require("../../models/Media");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

// Get All Media
const getMedia = async (req, res) => {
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

module.exports = {
  getMedia,
};

var mongoose = require("mongoose");
const SocialRecognition = require("../../models/SocialRecognition");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addSocialRecognition = async (req, res) => {
  try {
    if (!req.body.fullName) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "fullName is required",
      });
    }
    if (!req.body.image) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "image is required",
      });
    }

    let SocialRecognitionData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new SocialRecognition(SocialRecognitionData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SocialRecognition added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add SocialRecognition. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const viewSocialRecognition = async (req, res) => {
  try {
    SocialRecognition.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },

      {
        $sort: {
          createdOn: -1,
        },
      },
      {
        $project: {
          // status: 0,
          isDeleted: 0,
          // createdOn: 0,
          updatedOn: 0,

          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "view SocialRecognition list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        res.status(400).json({
          status: false,
          message: "Something went wrong on fetching social recognition.",
        });
      });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const editSocialRecognition = async (req, res) => {
  try {
    let dataCheck = await SocialRecognition.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
     return res.status(400).json({
        status: false,
        message: "No such SocialRecognition is exist !!",
      });
    }
    let updateData = await SocialRecognition.findOneAndUpdate(
      {
        _id: { $in: [new mongoose.Types.ObjectId(req.params.id)] },
      },
      {
        $set: {
          ...req.body,
          updatedOn: new Date(),
        },
      }
    );

    if (updateData) {
     return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SocialRecognition edited successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit SocialRecognition. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const deleteSocialRecognition = async (req, res) => {
  try {
    let dataCheck = await SocialRecognition.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such SocialRecognition is exist !!",
      });
    }
    let updateBannner = await SocialRecognition.findOneAndUpdate(
      {
        _id: { $in: [new mongoose.Types.ObjectId(req.params.id)] },
      },
      {
        $set: {
          isDeleted: true,
          updatedOn: new Date(),
        },
      }
    );

    if (updateBannner) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SocialRecognition deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message:
          "Failed to delete SocialRecognition. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

module.exports = {
  addSocialRecognition,
  viewSocialRecognition,
  editSocialRecognition,
  deleteSocialRecognition,
};

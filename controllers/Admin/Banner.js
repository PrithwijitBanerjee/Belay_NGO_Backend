var mongoose = require("mongoose");
const Banner = require("../../models/Banner");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addBanner = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "title is required",
      });
    }
    if (!req.body.image) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "image is required",
      });
    }
    if (!req.body.description) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "description is required",
      });
    }

    let bannerData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new Banner(bannerData).save();
    if (saveData) {
     return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Banner added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add banner. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

const viewBanner = async (req, res) => {
  try {
    Banner.aggregate([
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
          updatedOn:0,
          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "view banner list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        const errors = DBerror(error);
        res.status(ResponseCode.statusCode.serverError).json({
          status: false,
          message: "Server error, please try again",
          error: errors,
        });
      });
  } catch (error) {}
};

const editBanner = async (req, res) => {
  try {
    let dataCheck = await Banner.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such banner is exist !!",
      });
    }
    let updateBannner = await Banner.findOneAndUpdate(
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

    if (updateBannner) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Banner edited successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit banner. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

const changeStatus = async (req, res) => {
  try {
    // console.log(req.body,"body-0---")
    // console.log(req.params,"bodreq.params")

    const { id } = req.params;
    const changeStatusData = await Banner.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(id),
      },
      {
        status: req.body.status,
      },
      {
        new: true,
        projection: {
          isDeleted: 0,
          createdOn: 0,
          updatedOn: 0,
          __v: 0,
        },
      }
    );
    // console.log("changestatus--",changeStatusData);

    res.status(200).json({
      status: true,
      message: "Status changed successfully !!",
      data: changeStatusData,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error,please try again",
      data: error.message,
    });
  }
};

const deleteBanner = async (req, res) => {
  try {
    let dataCheck = await Banner.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such banner is exist !!",
      });
    }
    let updateBannner = await Banner.findOneAndUpdate(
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
        message: "Banner deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to delete banner. Please try again later.!!",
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
  addBanner,
  changeStatus,
  viewBanner,
  editBanner,
  deleteBanner
};




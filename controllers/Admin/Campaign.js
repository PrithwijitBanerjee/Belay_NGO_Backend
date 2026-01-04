var mongoose = require("mongoose");
const Campaign = require("../../models/Campaign");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addCampaign = async (req, res) => {
  try {
    if (!req.body.categoryId) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "categoryId is required",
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
    if (!req.body.days) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "days is required",
      });
    }
    let CampaignData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new Campaign(CampaignData).save();
    if (saveData) {
      res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Campaign added successfully !!",
      });
    } else {
      res.status(400).json({
        status: true,
        message: "Failed to add Campaign. Please try again later.!!",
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

const viewCampaign = async (req, res) => {
  try {
    Campaign.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
          pipeline: [
            {
              $match: { isDeleted: false },
            },
            {
              $project: {
                __v: 0,
                isDeleted: 0,
              },
            },
          ],
        },
      },
      {
        $unwind: { path: "$category" },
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
          categoryId: 0,
          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "view Campaign list successfully !!",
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

const editCampaign = async (req, res) => {
  try {
    let dataCheck = await Campaign.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such Campaign is exist !!",
      });
    }
    let updateBannner = await Campaign.findOneAndUpdate(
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
        message: "Campaign edited successfully !!",
      });
    } else {
     return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit Campaign. Please try again later.!!",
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

const deleteCampaign = async (req, res) => {
  try {
    let dataCheck = await Campaign.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such Campaign is exist !!",
      });
    }
    let updateBannner = await Campaign.findOneAndUpdate(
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
        message: "Campaign deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to delete Campaign. Please try again later.!!",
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

const changeStatus = async (req, res) => {
  try {
    // console.log(req.body,"body-0---")
    // console.log(req.params,"bodreq.params")

    const { id } = req.params;
    const changeStatusData = await Campaign.findOneAndUpdate(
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
    });
  }
};

module.exports = {
  addCampaign,
  changeStatus,
  viewCampaign,
  editCampaign,
  deleteCampaign,
};

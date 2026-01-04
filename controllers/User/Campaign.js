var mongoose = require("mongoose");
const Campaign = require("../../models/Campaign");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewCampaign = async (req, res) => {
  try {
    Campaign.aggregate([
      {
        $match: {
          status: true,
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

const categoryWiseCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    Campaign.aggregate([
      {
        $match: {
          status: true,
          isDeleted: false,
          categoryId: new mongoose.Types.ObjectId(id),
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
          isDeleted: 0,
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
        res.status(ResponseCode.statusCode.badRequest).json({
          status: false,
          message: "Something went wrong",
          error: errors,
        });
      });
  } catch (error) {
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Internal Server error, please try again",
    });
  }
};

// Get Campaign by ID with full details including donors
const getCampaignById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Valid Campaign ID is required",
      });
    }

    const campaign = await Campaign.findOne({
      _id: new mongoose.Types.ObjectId(id),
      status: true,
      isDeleted: false,
    }).populate("categoryId", "catName icon");

    if (!campaign) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Campaign not found",
      });
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Campaign details fetched successfully",
      data: campaign,
    });
  } catch (error) {
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Internal Server error, please try again",
      error: errors,
    });
  }
};

module.exports = {
  viewCampaign,
  categoryWiseCampaign,
  getCampaignById,
};

var mongoose = require("mongoose");
const Campaign = require("../../models/Campaign");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewDashboard = async (req, res) => {
  try {
    const totalDonationResult = await Campaign.aggregate([
      {
        $match: {
          isDeleted: false,
          status: true,
        },
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: "$currentTotalAmount" },
        },
      },
    ]);

    const totalDonationAmount = totalDonationResult[0]?.totalAmount || 0;
    const totalDonarResult = await Campaign.aggregate([
      {
        $match: {
          isDeleted: false,
          status: true,
        },
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: "$donors" },
        },
      },
    ]);
 
    const totalDonarCount = totalDonarResult[0]?.totalAmount || 0;
    console.log("totalDonarResult--", totalDonarResult);
    const totalCampaignsResult = await Campaign.aggregate([
      {
        $match: {
          isDeleted: false,
          status: true,
        },
      },
      {
        $group: {
          _id: null,
          totalCampaigns: { $sum: 1 },
        },
      },
    ]);
    const totalCampaignsCount = totalCampaignsResult[0]?.totalCampaigns || 0;
    res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Dashboard data fetched successfully !!",
      data: {
        totalDonationAmount,
        totalDonarCount,
        totalCampaignsCount,
      },
    });
  } catch (error) {
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

module.exports = {
  viewDashboard,
};

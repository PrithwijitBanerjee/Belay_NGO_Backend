const DonationReceipt = require("../../models/DonationReceipt");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

/**
 * Get User's All Donation Receipts
 * GET /api/v1/user/my-receipts
 */
const getMyReceipts = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Email is required",
      });
    }

    const receipts = await DonationReceipt.find({
      "donorInfo.email": email,
    })
      .populate("campaignId", "title image")
      .sort({ createdAt: -1 });

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Receipts retrieved successfully",
      count: receipts.length,
      data: receipts,
    });
  } catch (error) {
    console.error("Get My Receipts Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: errors,
      error: errors,
    });
  }
};

/**
 * Get Specific Receipt by ID
 * GET /api/v1/user/receipt/:receiptId
 */
const getReceiptById = async (req, res) => {
  try {
    const { receiptId } = req.params;

    if (!receiptId) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Receipt ID is required",
      });
    }

    const receipt = await DonationReceipt.findById(receiptId)
      .populate("campaignId", "title image")
      .populate("paymentId");

    if (!receipt) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Receipt not found",
      });
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Receipt retrieved successfully",
      data: receipt,
    });
  } catch (error) {
    console.error("Get Receipt By ID Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: errors,
      error: errors,
    });
  }
};

/**
 * Mark Receipt as Downloaded
 * PUT /api/v1/user/receipt/:receiptId/download
 */
const markAsDownloaded = async (req, res) => {
  try {
    const { receiptId } = req.params;

    if (!receiptId) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Receipt ID is required",
      });
    }

    const receipt = await DonationReceipt.findById(receiptId);

    if (!receipt) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Receipt not found",
      });
    }

    receipt.isDownloaded = true;
    receipt.downloadedAt = new Date();
    receipt.status = "downloaded";
    await receipt.save();

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Receipt marked as downloaded",
      data: receipt,
    });
  } catch (error) {
    console.error("Mark As Downloaded Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: errors,
      error: errors,
    });
  }
};

module.exports = {
  getMyReceipts,
  getReceiptById,
  markAsDownloaded,
};

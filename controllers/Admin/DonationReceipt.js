const DonationReceipt = require("../../models/DonationReceipt");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

/**
 * Get All Donation Receipts (Admin)
 * GET /api/v1/admin/all-receipts
 */
const getAllReceipts = async (req, res) => {
  try {
    const { search, status, startDate, endDate } = req.query;

    const query = {};

    // Search by donor name, email, receipt number
    if (search) {
      query.$or = [
        { "donorInfo.fullName": { $regex: search, $options: "i" } },
        { "donorInfo.email": { $regex: search, $options: "i" } },
        { receiptNo: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by date range
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const receipts = await DonationReceipt.find(query)
      .populate("campaignId", "title image")
      .populate("paymentId")
      .sort({ createdAt: -1 });

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Receipts retrieved successfully",
      count: receipts.length,
      data: receipts,
    });
  } catch (error) {
    console.error("Get All Receipts Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: errors,
      error: errors,
    });
  }
};

/**
 * Get Specific Receipt by ID (Admin)
 * GET /api/v1/admin/receipt/:receiptId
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
 * Get Receipt Statistics (Admin)
 * GET /api/v1/admin/receipt-stats
 */
const getReceiptStats = async (req, res) => {
  try {
    const totalReceipts = await DonationReceipt.countDocuments();
    const downloadedReceipts = await DonationReceipt.countDocuments({ isDownloaded: true });
    
    const totalAmount = await DonationReceipt.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const currentYear = new Date().getFullYear();
    const financialYear = `${currentYear}-${currentYear + 1}`;
    
    const currentYearReceipts = await DonationReceipt.countDocuments({ financialYear });
    const currentYearAmount = await DonationReceipt.aggregate([
      { $match: { financialYear } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Statistics retrieved successfully",
      data: {
        totalReceipts,
        downloadedReceipts,
        notDownloadedReceipts: totalReceipts - downloadedReceipts,
        totalAmount: totalAmount.length > 0 ? totalAmount[0].total : 0,
        currentFinancialYear: financialYear,
        currentYearReceipts,
        currentYearAmount: currentYearAmount.length > 0 ? currentYearAmount[0].total : 0,
      },
    });
  } catch (error) {
    console.error("Get Receipt Stats Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: errors,
      error: errors,
    });
  }
};

module.exports = {
  getAllReceipts,
  getReceiptById,
  getReceiptStats,
};

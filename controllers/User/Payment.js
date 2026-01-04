const mongoose = require("mongoose");
const crypto = require("crypto");
const razorpayInstance = require("../../config/razorpay");
const UserPayment = require("../../models/UserPayment");
const Campaign = require("../../models/Campaign");
const DonationReceipt = require("../../models/DonationReceipt");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

/**
 * Create Razorpay Order for Payment
 * POST /api/v1/user/create-order
 */
const createOrder = async (req, res) => {
  try {
    const { campaignId, amount, fullName, email, phoneNumber, pan, aadhaar, address } = req.body;

    // Validation
    if (!campaignId || !mongoose.Types.ObjectId.isValid(campaignId)) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Valid Campaign ID is required",
      });
    }

    if (!amount || amount < 1) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Minimum amount is ₹1",
      });
    }

    if (!fullName || !email || !phoneNumber) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Full name, email, and phone number are required",
      });
    }

    // Check if campaign exists
    const campaign = await Campaign.findOne({
      _id: campaignId,
      isDeleted: false,
      status: true,
    });

    if (!campaign) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Campaign not found or inactive",
      });
    }

    // Create Razorpay order
    const options = {
      amount: amount * 100, // Amount in paise (1 INR = 100 paise)
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        campaignId: campaignId,
        campaignTitle: campaign.title,
        donorName: fullName,
        donorEmail: email,
      },
    };

    const razorpayOrder = await razorpayInstance.orders.create(options);

    // Save payment record in database with donor info
    const paymentData = new UserPayment({
      campaignId: new mongoose.Types.ObjectId(campaignId),
      orderId: razorpayOrder.id,
      fullName,
      email,
      phoneNumber: phoneNumber || "",
      pan: pan || "",
      aadhaar: aadhaar || "",
      address: address || "",
      amount: amount,
      currency: "INR",
      status: "created",
      createdOn: new Date(),
    });

    await paymentData.save();

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Order created successfully",
      data: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
        campaignTitle: campaign.title,
        fullName,
        email,
        phoneNumber,
      },
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Failed to create order. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

/**
 * Verify Razorpay Payment
 * POST /api/v1/user/verify-payment
 */
const verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentId, signature, campaignId } = req.body;

    // Validation
    if (!orderId || !paymentId || !signature) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Order ID, Payment ID, and Signature are required",
      });
    }

    // Verify signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (generatedSignature !== signature) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Invalid payment signature",
      });
    }

    // Find payment record
    const payment = await UserPayment.findOne({ orderId, isDeleted: false });

    if (!payment) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Payment record not found",
      });
    }

    // Update payment record
    payment.paymentId = paymentId;
    payment.razorpaySignature = signature;
    payment.status = "captured";
    payment.updatedOn = new Date();
    await payment.save();

    // Update campaign amounts and donor count
    const campaign = await Campaign.findById(payment.campaignId);
    if (campaign) {
      campaign.currentTotalAmount = (campaign.currentTotalAmount || 0) + payment.amount;
      campaign.donors = (campaign.donors || 0) + 1;
      campaign.updatedOn = new Date();

      // Update donor tracking
      const donorEntry = {
        name: payment.fullName,
        amount: payment.amount,
      };

      // Initialize ourDonor if not exists
      if (!campaign.ourDonor) {
        campaign.ourDonor = { topDonors: [], recentDonors: [] };
      }

      // Add to recent donors (keep last 10)
      if (!campaign.ourDonor.recentDonors) {
        campaign.ourDonor.recentDonors = [];
      }
      campaign.ourDonor.recentDonors.unshift(donorEntry);
      if (campaign.ourDonor.recentDonors.length > 10) {
        campaign.ourDonor.recentDonors = campaign.ourDonor.recentDonors.slice(0, 10);
      }

      // Update top donors (keep top 10 by amount)
      if (!campaign.ourDonor.topDonors) {
        campaign.ourDonor.topDonors = [];
      }
      campaign.ourDonor.topDonors.push(donorEntry);
      campaign.ourDonor.topDonors.sort((a, b) => b.amount - a.amount);
      if (campaign.ourDonor.topDonors.length > 10) {
        campaign.ourDonor.topDonors = campaign.ourDonor.topDonors.slice(0, 10);
      }

      await campaign.save();

      // Create donation receipt
      const donationReceipt = new DonationReceipt({
        userId: payment.userId || null,
        paymentId: payment._id,
        campaignId: campaign._id,
        campaignName: campaign.title,
        donorInfo: {
          fullName: payment.fullName,
          email: payment.email,
          phone: payment.phoneNumber,
          pan: payment.pan || '',
          aadhaar: payment.aadhaar || '',
          address: payment.address || ''
        },
        amount: payment.amount,
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        paymentMethod: 'Razorpay'
      });

      await donationReceipt.save();

      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Payment verified successfully",
        data: {
          paymentId,
          orderId,
          amount: payment.amount,
          status: payment.status,
          receiptId: donationReceipt._id,
          receiptNo: donationReceipt.receiptNo
        },
      });
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Payment verified successfully",
      data: {
        paymentId,
        orderId,
        amount: payment.amount,
        status: payment.status,
      },
    });
  } catch (error) {
    console.error("Verify Payment Error:", error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Failed to verify payment. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

/**
 * Get Payment Details by Order ID
 * GET /api/v1/user/payment/:orderId
 */
const getPaymentDetails = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Order ID is required",
      });
    }

    const payment = await UserPayment.findOne({ orderId, isDeleted: false })
      .populate("campaignId", "title image goalAmount currentTotalAmount")
      .exec();

    if (!payment) {
      return res.status(ResponseCode.statusCode.dataNotmatch).json({
        status: false,
        message: "Payment not found",
      });
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Payment details fetched successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Get Payment Details Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Failed to fetch payment details",
      error: errors,
    });
  }
};

/**
 * Get All Payments for a Campaign
 * GET /api/v1/user/campaign-payments/:campaignId
 */
const getCampaignPayments = async (req, res) => {
  try {
    const { campaignId } = req.params;

    if (!campaignId || !mongoose.Types.ObjectId.isValid(campaignId)) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Valid Campaign ID is required",
      });
    }

    const payments = await UserPayment.find({
      campaignId: new mongoose.Types.ObjectId(campaignId),
      status: "captured",
      isDeleted: false,
    })
      .sort({ createdOn: -1 })
      .select("fullName amount createdOn")
      .exec();

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Campaign payments fetched successfully",
      data: payments,
    });
  } catch (error) {
    console.error("Get Campaign Payments Error:", error);
    const errors = DBerror(error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Failed to fetch campaign payments",
      error: errors,
    });
  }
};

/**
 * Handle Payment Failure
 * POST /api/v1/user/payment-failed
 */
const paymentFailed = async (req, res) => {
  try {
    const { orderId, errorCode, errorDescription } = req.body;

    if (!orderId) {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Order ID is required",
      });
    }

    // Update payment status to failed
    const payment = await UserPayment.findOne({ orderId, isDeleted: false });

    if (payment) {
      payment.status = "failed";
      payment.updatedOn = new Date();
      await payment.save();
    }

    return res.status(ResponseCode.statusCode.success).json({
      status: true,
      message: "Payment failure recorded",
      data: {
        orderId,
        status: "failed",
      },
    });
  } catch (error) {
    console.error("Payment Failed Error:", error);
    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Failed to record payment failure",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getPaymentDetails,
  getCampaignPayments,
  paymentFailed,
};

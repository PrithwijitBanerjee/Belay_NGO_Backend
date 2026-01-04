const mongoose = require("mongoose");

const CampaignSchema = mongoose.Schema({
  title: { type: String, default: "" },
  heading: { type: String, default: "" }, // Merged from DonateNow - main heading for donation page
  categoryId: { type: mongoose.Schema.ObjectId, ref: "Category" },
  image: { type: String, default: "" },
  bannerImage: { type: String, default: "" }, // Merged from DonateNow
  videoLink: { type: String, default: "" }, // Merged from DonateNow
  campaignerName: { type: String, default: "" },
  donors: { type: Number, default: 0 }, //no of donors
  campaignerAddress: { type: String, default: "" },
  goalAmount: {
    type: Number,
    default: 0,
  }, // Same as totalGoalAmount from DonateNow
  currentTotalAmount: { type: Number, default: 0 }, // Same as currentAmount from DonateNow
  description: { type: String, default: "" },
  smallText1: { type: String, default: "" }, // Merged from DonateNow
  smallText2: { type: String, default: "" }, // Merged from DonateNow
  days: { type: String, default: "" },
  // Donor tracking merged from DonateNow (auto-populated by payment system)
  ourDonor: {
    topDonors: [
      {
        name: { type: String },
        amount: { type: Number },
      },
    ],
    recentDonors: [
      {
        name: { type: String },
        amount: { type: Number },
      },
    ],
  },
  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  createdOn: {
    type: Date,
  },
  updatedOn: {
    type: Date,
  },
});

module.exports = mongoose.model("Campaign", CampaignSchema);

const mongoose = require("mongoose");

const HowItWorksSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  slag: { type: String, default: "how_it_works" },
  missionTitle: {
    type: String,
  },
  missionDescription: {
    type: String,
  },
  chartismTitle: {
    type: String,
  },
  chartismDescription: [
    {
      stepNumber: Number,
      description: String,
    },
  ],
  transparencySectionTitle: { type: String },
  images: [
    {
      label: String,
      imageUrl: String,
    },
  ],
  createdOn: {
    type: Date,
    default: Date.now,
  },
  updatedOn: {
    type: Date,
  },
});

module.exports = mongoose.model("HowItWorks", HowItWorksSchema);

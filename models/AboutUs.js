const mongoose = require("mongoose");

const AboutUsSchema = new mongoose.Schema({
  title: {
    type: String,
    default: "About Us",
  },
  slag: { type: String, default: "about_us" },
  description: {
    type: String,
    default: "",
  },
  missionStatement: {
    type: String,
    default: "",
  },
  initiatives: [
    {
      type: String,
    },
  ],
  image1: { type: String, default: "" },
  image2: { type: String, default: "" },
  image3: { type: String, default: "" },
  image4: { type: String, default: "" },
  createdOn: {
    type: Date,
    default: Date.now,
  },
  updatedOn: {
    type: Date,
  },
});

module.exports = mongoose.model("AboutUs", AboutUsSchema);

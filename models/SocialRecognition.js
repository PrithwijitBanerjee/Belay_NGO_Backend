const mongoose = require("mongoose");

const SocialRecognitionSchema = mongoose.Schema({
  fullName: {
    type: String,
    default: "",
  },

  image: {
    type: String,
    default: "",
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

module.exports = mongoose.model("SocialRecognition", SocialRecognitionSchema);

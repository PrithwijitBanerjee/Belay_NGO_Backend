const mongoose = require("mongoose");

const MediaSchema = mongoose.Schema({
  title: { type: String, default: "" },
  media: { type: String, default: "" },
});

module.exports = mongoose.model("Media", MediaSchema);

const mongoose = require("mongoose");

const CategorySchema = mongoose.Schema({
  catName: { type: String, default: "" },
  status: {
    type: Boolean,
    default: true,
  },
  icon:{type: String, default: "" },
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

module.exports = mongoose.model("Category", CategorySchema);

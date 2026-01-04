const mongoose = require("mongoose");
const passwordHash = require("password-hash");

const AdminSchema = mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  role: { type: String },
  phoneNo: { type: Number },
  photo: { type: String, default: "" },
  token: {
    type: String,
  },
  password: {
    type: String,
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

AdminSchema.methods.comparePassword = function (adminPassword) {
  return passwordHash.verify(adminPassword, this.password);
};

module.exports = mongoose.model("admin", AdminSchema);

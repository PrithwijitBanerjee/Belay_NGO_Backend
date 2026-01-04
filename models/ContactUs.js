const mongoose = require("mongoose");

const ContactUsSchema = mongoose.Schema({
  fullName: {
    type: String,default:""
  },
  email: {
    type: String,default:""
  },
  subject: {
    type: String,default:""
  },
  message: {
    type: String,default:""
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

module.exports = mongoose.model("ContactUs", ContactUsSchema);

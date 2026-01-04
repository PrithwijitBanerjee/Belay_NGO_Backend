const mongoose = require("mongoose");
const Admin = require("../../models/Admin");
const responceCode = require("../../ResponseCode/responce");
const passwordHash = require("password-hash");
const { DBerror } = require("../../service/errorHandeler");
var jwt = require("jsonwebtoken");
const S3 = require("../../service/s3");

function createToken(data) {
  return jwt.sign(data, process.env.SECRET_KEY);
}

const register = async (req, res) => {
  if (!req.body.email) {
    return res.status(400).json({
      status: false,
      message: "email is required",
    });
  }
  if (!req.body.password) {
    return res.status(400).json({
      status: false,
      message: "password is required",
    });
  }

  let adminData = {
    ...req.body,
    password: passwordHash.generate(req.body.password),
    token: createToken(req.body),
    createdOn: new Date(),
  };

  const adminInsert = await new Admin(adminData);

  return adminInsert
    .save()
    .then((data) => {
      console.log("dataiii", data);
      return res.status(responceCode.statusCode.success).json({
        status: true,
        message: "Admin created successfully",
        data: data.token,
      });
    })
    .catch((error) => {
      console.log(error, "hsjsh");
      const errors = DBerror(error);
      res.status(responceCode.statusCode.serverError).json({
        status: false,
        message: errors,
        error: errors,
      });
    });
};

const getTokenData = async (token) => {
  let adminData = await Admin.findOne({ token: token }).exec();
  return adminData;
};

const login = async (req, res) => {
   if (!req.body.email) {
    return res.status(400).json({
      status: false,
      message: "email is required",
    });
  }
  if (!req.body.password) {
    return res.status(400).json({
      status: false,
      message: "password is required",
    });
  }

  await Admin.findOne({ email: req.body.email, status: true })
    // .populate("city", "name image _id")
    .then((data) => {
      if (data != null && data.comparePassword(req.body.password)) {
        data.password = null;
        res.status(responceCode.statusCode.success).json({
          status: true,
          message: "Logged in successfully",
          data: data,
        });
      } else {
        res.status(responceCode.statusCode.dataNotmatch).json({
          status: false,
          message: "No admin found",
          data: null,
        });
      }
    })
    .catch((error) => {
      const errors = DBerror(error);
      res.status(responceCode.statusCode.serverError).json({
        status: false,
        message: errors,
        error: errors,
      });
    });
};

const viewAdmin = async (req, res) => {
  await Admin.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(req.user._id),
      },
    },
    {
      $project: {
        isDeleted: 0,
        createdOn: 0,
        __v: 0,
        status: 0,
      },
    },
  ])
    .then((data) => {
      res.status(responceCode.statusCode.success).json({
        status: true,
        message: "Get profile",
        data: data[0],
      });
    })
    .catch((error) => {
      const errors = DBerror(error);
      res.status(responceCode.statusCode.serverError).json({
        status: false,
        message: errors,
        error: errors,
      });
    });
};

const imageUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: false,
        message: "No file uploaded"
      });
    }

    let uploadData = await S3.doUpload(req, "media");
    
    if (!uploadData.status) {
      return res.status(400).json({
        status: false,
        message: uploadData.message || "Upload failed",
        error: uploadData.error
      });
    }

    res.status(200).json({
      status: true,
      message: "File uploaded successfully",
      fileType: uploadData.fileType,
      image: uploadData.url,
      data: uploadData.data
    });
  } catch (error) {
    console.log("Upload error:", error);
    res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message
    });
  }
};


module.exports = {
  register,
  getTokenData,
  login,
  viewAdmin,
  imageUpload
};

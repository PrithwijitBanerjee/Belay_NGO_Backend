var mongoose = require("mongoose");
const SubHeading = require("../../models/SubHeading");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewSubHeading = async (req, res) => {
  try {
    SubHeading.aggregate([
      {
        $match: {
          status: true,
          isDeleted: false,
        },
      },
      {
        $sort: {
          createdOn: -1,
        },
      },
      {
        $project: {
          status: 0,
          isDeleted: 0,
          updatedOn: 0,
          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "View subHeading list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        const errors = DBerror(error);
        res.status(ResponseCode.statusCode.serverError).json({
          status: false,
          message: "Server error, please try again",
          error: errors,
        });
      });
  } catch (error) {
    const errors = DBerror(error);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

module.exports = {
  viewSubHeading,
};

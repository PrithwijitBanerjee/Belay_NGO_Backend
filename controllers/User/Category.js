var mongoose = require("mongoose");
const Category = require("../../models/Category");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewCategory = async (req, res) => {
  try {
    Category.aggregate([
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
          isDeleted: 0,
          updatedOn: 0,
          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "view Category list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        const errors = DBerror(error);
        res.status(ResponseCode.statusCode.badRequest).json({
          status: false,
          message: "Something went wrong while fetching category list",
        });
      });
  } catch (error) {
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

module.exports = {
  viewCategory,
};

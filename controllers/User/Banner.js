var mongoose = require("mongoose");
const Banner = require("../../models/Banner");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewBanner = async (req, res) => {
  try {
    Banner.aggregate([
      {
        $match: {
          isDeleted: false,
          status:true,
        },
      },
      {
        $sort: {
          createdOn: -1,
        },
      },
      {
        $project: {
          // status: 0,
          isDeleted: 0,
          // createdOn: 0,
          updatedOn: 0,
          __v: 0,
        },
      },
    ])
      .then((data) => {
        res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "view banner list successfully !!",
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
  } catch (error) {}
};

module.exports = {
  viewBanner,
};

var mongoose = require("mongoose");
const Faq = require("../../models/Faq");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewFaq = async (req, res) => {
  try {
    Faq.aggregate([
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
          message: "view Faq list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        const errors = DBerror(error);
        res.status(ResponseCode.statusCode.badRequest).json({
          status: false,
          message: "Something went wrong while fetching Faq list",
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
  viewFaq,
};

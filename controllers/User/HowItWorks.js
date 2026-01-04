var mongoose = require("mongoose");
const HowItWorks = require("../../models/HowITWorks");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");
const HowITWorks = require("../../models/HowITWorks");

const getHowITWorks = async (req, res) => {
  try {
    let getData = await HowITWorks.aggregate([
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
    ]);
    if (getData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "HowITWorks fetched successfully !!",
        data: getData[0],
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to get HowITWorks. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    return res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};


module.exports = {
  getHowITWorks,
 
};

var mongoose = require("mongoose");
const SocialRecognition = require("../../models/SocialRecognition");
const ResponseCode = require("../../ResponseCode/responce");

const getSocialRecognition = async (req, res) => {
   try {
     SocialRecognition.aggregate([
       {
         $match: {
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
           message: "view social recognition list successfully !!",
           data: data,
         });
       })
       .catch((error) => {
         const errors = DBerror(error);
         res.status(ResponseCode.statusCode.badRequest).json({
           status: false,
           message: "Something went wrong while fetching social recognition list",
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
  getSocialRecognition,
};

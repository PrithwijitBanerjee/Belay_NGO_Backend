var mongoose = require("mongoose");
const AboutUs = require("../../models/AboutUs");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addAboutUs = async (req, res) => {
  try {
    // if (!req.body.description) {
    //   return res.status(ResponseCode.statusCode.requiredError).json({
    //     status: false,
    //     message: "description is required",
    //   });
    // }

    let aboutUsData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new AboutUs(aboutUsData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "About us added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add about us. Please try again later.!!",
      });
    }
  } catch (err) {
    console.log("errr", err);
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const getAboutUs = async (req, res) => {
  try {
    let getData = await AboutUs.aggregate([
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
        message: "AboutUs fetched successfully !!",
        data: getData[0],
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to get AboutUs. Please try again later.!!",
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

const editAboutUs= async (req, res) => {
  try {
    const {id} = req.params;
    let updateData = {
      ...req.body,
      updatedOn: Date.now(),
    };
    let findData = await AboutUs.findOne({_id:id});
    if (findData) {
      let saveData = await AboutUs.findOneAndUpdate(
        { _id: id },
        {
          $set: updateData,
        },
        {
          new: true,
        }
      );
      if (saveData) {
        return res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "About us edited successfully !!",
          data:saveData
        });
      } else {
        return res.status(400).json({
          status: false,
          message: "Failed to edit about us. Please try again later.!!",
        });
      }
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "about us data is not exist",
      });
    }
  } catch (err) {
    console.log("errr", err);
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

module.exports = {
  getAboutUs,
  addAboutUs,
  editAboutUs
};

var mongoose = require("mongoose");
const HowItWorks = require("../../models/HowITWorks");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");
const HowITWorks = require("../../models/HowITWorks");

const addHowITWorks = async (req, res) => {
  try {
    let howITWorksData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new HowItWorks(howITWorksData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "How it works added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to how it works. Please try again later.!!",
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

const editHowITWorks = async (req, res) => {
  try {
    const {id} = req.params;
    let howITWorksData = {
      ...req.body,
      updatedOn: Date.now(),
    };
    let findHowItWorks = await HowITWorks.findOne({_id:id});
    if (findHowItWorks) {
      let saveData = await HowItWorks.findOneAndUpdate(
        { _id: id },
        {
          $set: howITWorksData,
        },
        {
          new: true,
        }
      );
      if (saveData) {
        return res.status(ResponseCode.statusCode.success).json({
          status: true,
          message: "How it works edited successfully !!",
          data:saveData
        });
      } else {
        return res.status(400).json({
          status: false,
          message: "Failed to edit how it works. Please try again later.!!",
        });
      }
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "How it works data is not exist",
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
  addHowITWorks,
  editHowITWorks,
};

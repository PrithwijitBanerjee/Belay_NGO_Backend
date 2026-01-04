var mongoose = require("mongoose");
const Faq = require("../../models/Faq");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addFaq = async (req, res) => {
  try {
    if (!req.body.question) {
      return res.status(400).json({
        status: false,
        message: "question is required",
      });
    }
    if (!req.body.answer) {
      return res.status(400).json({
        status: false,
        message: "answer is required",
      });
    }

    let FaqData = {
      ...req.body,
      createdOn: Date.now(),
    };

    let saveData = await new Faq(FaqData).save();
    if (saveData) {
      return res.status(200).json({
        status: true,
        message: "Faq added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add Faq. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);

    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const viewFaq = async (req, res) => {
  try {
    Faq.aggregate([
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
          message: "view Faq list successfully !!",
          data: data,
        });
      })
      .catch((error) => {
        res.status(ResponseCode.statusCode.badRequest).json({
          status: false,
          message: "Something went wrong while fetching faq",
        });
      });
  } catch (error) {
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};

const editFaq = async (req, res) => {
  try {
    let dataCheck = await Faq.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such Faq is exist !!",
      });
    }
    let updateBannner = await Faq.findOneAndUpdate(
      {
        _id: { $in: [new mongoose.Types.ObjectId(req.params.id)] },
      },
      {
        $set: {
          ...req.body,
          updatedOn: new Date(),
        },
      }
    );

    if (updateBannner) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Faq edited successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit Faq. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

const changeStatus = async (req, res) => {
  try {
    // console.log(req.body,"body-0---")
    // console.log(req.params,"bodreq.params")

    const { id } = req.params;
    const changeStatusData = await Faq.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(id),
      },
      {
        status: req.body.status,
      },
      {
        new: true,
        projection: {
          isDeleted: 0,
          createdOn: 0,
          updatedOn: 0,
          __v: 0,
        },
      }
    );
    // console.log("changestatus--",changeStatusData);

    res.status(200).json({
      status: true,
      message: "Status changed successfully !!",
      data: changeStatusData,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error,please try again",
    });
  }
};

const deleteFaq = async (req, res) => {
  try {
    let dataCheck = await Faq.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such Faq is exist !!",
      });
    }
    let updateData = await Faq.findOneAndUpdate(
      {
        _id: { $in: [new mongoose.Types.ObjectId(req.params.id)] },
      },
      {
        $set: {
          isDeleted: true,
          updatedOn: new Date(),
        },
      }
    );

    if (updateData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Faq deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to delete Faq. Please try again later.!!",
      });
    }
  } catch (err) {
    // console.log("errr", err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
    });
  }
};
module.exports = {
  addFaq,
  changeStatus,
  viewFaq,
  editFaq,
  deleteFaq,
};

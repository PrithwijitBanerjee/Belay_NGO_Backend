var mongoose = require("mongoose");
const SubHeading = require("../../models/SubHeading");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addSubHeading = async (req, res) => {
  try {
    if (!req.body.logo) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "logo is required",
      });
    }
    if (!req.body.heading) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "heading is required",
      });
    }
    if (!req.body.subHeading) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "subHeading is required",
      });
    }

    let subHeadingData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let saveData = await new SubHeading(subHeadingData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SubHeading added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add subHeading. Please try again later.!!",
      });
    }
  } catch (err) {
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

const viewSubHeading = async (req, res) => {
  try {
    SubHeading.aggregate([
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

const editSubHeading = async (req, res) => {
  try {
    let dataCheck = await SubHeading.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such subHeading exists !!",
      });
    }
    let updateSubHeading = await SubHeading.findOneAndUpdate(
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

    if (updateSubHeading) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SubHeading edited successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit subHeading. Please try again later.!!",
      });
    }
  } catch (err) {
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

const deleteSubHeading = async (req, res) => {
  try {
    const { id } = req.params;
    let dataCheck = await SubHeading.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such subHeading exists !!",
      });
    }

    const deleteData = await SubHeading.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(id),
      },
      {
        $set: {
          isDeleted: true,
        },
      }
    );
    if (deleteData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "SubHeading deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to delete subHeading !!",
      });
    }
  } catch (err) {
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
    const { id } = req.params;
    const changeStatusData = await SubHeading.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(id),
      },
      [
        {
          $set: {
            status: {
              $cond: {
                if: { $eq: ["$status", true] },
                then: false,
                else: true,
              },
            },
          },
        },
      ],
      { new: true }
    );
    if (changeStatusData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Status changed successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to change status !!",
      });
    }
  } catch (err) {
    const errors = DBerror(err);
    res.status(ResponseCode.statusCode.serverError).json({
      status: false,
      message: "Server error, please try again",
      error: errors,
    });
  }
};

module.exports = {
  addSubHeading,
  viewSubHeading,
  editSubHeading,
  deleteSubHeading,
  changeStatus,
};

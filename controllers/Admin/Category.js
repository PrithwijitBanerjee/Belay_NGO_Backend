var mongoose = require("mongoose");
const Category = require("../../models/Category");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addCategory = async (req, res) => {
  try {
    if (!req.body.catName) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "catName is required",
      });
    }
    if (!req.body.icon) {
      return res.status(ResponseCode.statusCode.requiredError).json({
        status: false,
        message: "icon is required",
      });
    }

    let CategoryData = {
      ...req.body,
      createdOn: Date.now(),
    };
    let chcekCat = await Category.findOne({catName:req.body.catName});
    if(chcekCat){
        return res.status(400).json({
            status:false,
            message:"This category name already exist."
        })
    }
    let saveData = await new Category(CategoryData).save();
    if (saveData) {
      return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Category added successfully !!",
      });
    } else {
      return res.status(400).json({
        status: false,
        message: "Failed to add Category. Please try again later.!!",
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

const viewCategory = async (req, res) => {
  try {
    Category.aggregate([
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

const editCategory = async (req, res) => {
  try {
    let dataCheck = await Category.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
     return res.status(400).json({
        status: false,
        message: "No such Category is exist !!",
      });
    }
    let updateBannner = await Category.findOneAndUpdate(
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
        message: "Category edited successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to edit Category. Please try again later.!!",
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
    const changeStatusData = await Category.findOneAndUpdate(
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
      data: error.message,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    let dataCheck = await Category.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!dataCheck) {
      return res.status(400).json({
        status: false,
        message: "No such category is exist !!",
      });
    }
    let updateBannner = await Category.findOneAndUpdate(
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

    if (updateBannner) {
     return res.status(ResponseCode.statusCode.success).json({
        status: true,
        message: "Category deleted successfully !!",
      });
    } else {
      return res.status(ResponseCode.statusCode.badRequest).json({
        status: false,
        message: "Failed to delete category. Please try again later.!!",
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
  addCategory,
  changeStatus,
  viewCategory,
  editCategory,
  deleteCategory,
};

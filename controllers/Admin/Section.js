var mongoose = require("mongoose");
const Section = require("../../models/Section");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const addSection = async (req, res) => {
    try {
        if (!req.body.heading) {
            return res.status(ResponseCode.statusCode.requiredError).json({
                status: false,
                message: "heading is required",
            });
        }
        if (!req.body.description) {
            return res.status(ResponseCode.statusCode.requiredError).json({
                status: false,
                message: "description is required",
            });
        }
        if (!req.body.photo) {
            return res.status(ResponseCode.statusCode.requiredError).json({
                status: false,
                message: "photo is required",
            });
        }

        let sectionData = {
            ...req.body,
            createdOn: Date.now(),
        };
        let saveData = await new Section(sectionData).save();
        if (saveData) {
            return res.status(ResponseCode.statusCode.success).json({
                status: true,
                message: "Section added successfully !!",
            });
        } else {
            return res.status(400).json({
                status: false,
                message: "Failed to add section. Please try again later.!!",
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

const viewSection = async (req, res) => {
    try {
        const data = await Section.findOne({ isDeleted: false })
            .select("-isDeleted -updatedOn -__v")
            .sort({ createdOn: -1 });

        if (!data) {
            return res.status(ResponseCode.statusCode.badRequest).json({
                status: false,
                message: "No section found",
            });
        }

        res.status(ResponseCode.statusCode.success).json({
            status: true,
            message: "View section successfully !!",
            data: data,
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

module.exports = {
    addSection,
    viewSection,
};

var mongoose = require("mongoose");
const Section = require("../../models/Section");
const ResponseCode = require("../../ResponseCode/responce");
const { DBerror } = require("../../service/errorHandeler");

const viewSection = async (req, res) => {
    try {
        const data = await Section.findOne({ status: true, isDeleted: false })
            .select("-status -isDeleted -updatedOn -__v")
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
    viewSection,
};

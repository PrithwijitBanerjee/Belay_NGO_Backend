const HomeGallery = require("../../models/HomeGallery");
const responceCode = require("../../ResponseCode/responce");
const DBerror = require("../../service/errorHandeler");

// Get Home Gallery
const get = async (req, res) => {
    try {
        const homeGallery = await HomeGallery.findOne().populate('mediaIds');

        res.status(responceCode.statusCode.success).json({
            status: true,
            message: "Home gallery retrieved successfully",
            data: homeGallery
        });
    } catch (error) {
        const errors = DBerror(error);
        res.status(responceCode.statusCode.serverError).json({
            status: false,
            message: errors,
            error: errors
        });
    }
};

module.exports = {
    get
};

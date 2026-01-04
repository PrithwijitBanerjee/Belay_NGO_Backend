const HomeGallery = require("../../models/HomeGallery");
const responceCode = require("../../ResponseCode/responce");
const DBerror = require("../../service/errorHandeler");

// Add or Edit Home Gallery (Create first time, Update afterwards)
const addEdit = async (req, res) => {
    try {
        const { mediaIds } = req.body;

        // Check if document exists
        let homeGallery = await HomeGallery.findOne();

        if (homeGallery) {
            // Update existing document
            homeGallery.mediaIds = mediaIds;
            await homeGallery.save();

            res.status(responceCode.statusCode.success).json({
                status: true,
                message: "Home gallery updated successfully",
                data: homeGallery
            });
        } else {
            // Create new document
            homeGallery = new HomeGallery({ mediaIds });
            await homeGallery.save();

            res.status(responceCode.statusCode.success).json({
                status: true,
                message: "Home gallery created successfully",
                data: homeGallery
            });
        }
    } catch (error) {
        const errors = DBerror(error);
        res.status(responceCode.statusCode.serverError).json({
            status: false,
            message: errors,
            error: errors
        });
    }
};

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
    addEdit,
    get
};

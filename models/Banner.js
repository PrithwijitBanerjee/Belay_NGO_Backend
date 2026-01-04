const mongoose = require("mongoose")

const BannerSchema = mongoose.Schema({

    title: {
        type: String,
    },
    description: {
        type: String,
    },
    image: {
        type: String,
    },
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    createdOn: {
        type: Date,
    },
    updatedOn: {
        type: Date
    }

})

module.exports = mongoose.model('Banner', BannerSchema)

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const homeGallerySchema = new Schema({
    mediaIds: [{
        type: Schema.Types.ObjectId,
        ref: 'Media'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('HomeGallery', homeGallerySchema);

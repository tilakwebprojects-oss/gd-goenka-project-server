const { Schema, model } = require('mongoose');

const programSchema = new Schema({

    title: {
        type: String
    },
    slug: {
        type: String
    },

    thumbnailImgUrl: {
        type: String
    },
    featureImgUrl: {
        type: String
    },
    description: {
        type: String
    },
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },

}, { timestamps: true });

const programModel = model('program', programSchema);

module.exports = programModel;
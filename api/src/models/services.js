const { Schema, model } = require('mongoose');

const servicesSchema = new Schema({
    index: {
        type: Number
    },
    title: {
        type: String
    },
    slug: {
        type: String
    },
    description: {
        type: String
    },

    thumbnailImgUrl:{
        type: String
    },
    relatedProgramsId: [{
        type: Schema.Types.ObjectId,
        ref: 'programs'
    }],
    
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },

}, { timestamps: true });

const serviceModel = model('service', servicesSchema);

module.exports = serviceModel;
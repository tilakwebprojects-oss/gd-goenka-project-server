const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    name: {
        type: String,
    },
    video: {
        type: String,
    },
    
    
    designation: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const testimonialsVideoModel = model('testimonialVideo',modelSchema);
module.exports = testimonialsVideoModel;
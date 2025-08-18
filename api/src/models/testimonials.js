const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    name: {
        type: String,
    },
    image: {
        type: String,
    },
    message: {
        type: String,
    },
    rating: {
        type: Number,
    },
    designation: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const testimonialsModel = model('testimonial',modelSchema);
module.exports = testimonialsModel;
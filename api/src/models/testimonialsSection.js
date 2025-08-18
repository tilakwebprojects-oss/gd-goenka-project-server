const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    heading: {
        type: String,
    },
    subHeading: {
        type: String,
    },
   
    testimonials:{
        type:Array,
      },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const testimonialsSectionModel = model('testimonialsSection', modelSchema);
module.exports = testimonialsSectionModel;
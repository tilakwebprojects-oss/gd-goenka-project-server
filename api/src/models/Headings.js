const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
  title: {
    type: String,
  },
  subTitle: {
    type: String,
  },
  type:{
    type:String,
    enum:["CHAMPION SECTION","PROPERTY SECTION","BLOG SECTION","POPULAR PLACE SECTION","SERVICE SECTION","ABOUT SECTION","BLOG SECTION","TRUSTED BRANDS"]
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: false });


const headingModel = model('section_heading', modelSchema);
module.exports = headingModel;
const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
  heading: {
    type: String,
  },
  subHeading: {
    type: String,
  },
  
  banners: [{
    url: String
  }],
 
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: false });


const bannerModel = model('home_banner', modelSchema);
module.exports = bannerModel;
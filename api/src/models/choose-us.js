const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
  heading: {
    type: String,
  },
  subHeading: {
    type: String,
  },
  points: [{
    icon: String,
    title: String,
    subTitle: String,
  }],
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: false });


const chooseUsModel = model('choose_us', modelSchema);
module.exports = chooseUsModel;
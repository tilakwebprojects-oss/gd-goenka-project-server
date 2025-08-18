const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
  data: [{
    title: String,
    value: String,
  }],
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: false });


const goldStripeModel = model('gold_strip', modelSchema);
module.exports = goldStripeModel;
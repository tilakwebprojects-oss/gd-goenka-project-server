const { Schema, model } = require("mongoose");

const enquirySchema = new Schema({
  name: {
    type: String,
  },
  phone: {
    type: String,
  },
  email: {
    type: String,
  },
  projectName: {
    type: String,
  },
  message: {
    type: String,
  },
  status: {
    type: Boolean,
    default: true,
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },
});

const enquiryModel = model("enquiry", enquirySchema);
module.exports = enquiryModel;

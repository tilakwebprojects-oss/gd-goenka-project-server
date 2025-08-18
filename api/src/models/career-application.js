const { Schema, model } = require("mongoose");

const careerApplicationSchema = new Schema({
  name: {
    type: String,
  },
  phone: {
    type: String,
  },
  email: {
    type: String,
  },
  resume: {
    type: String
  },
  salary: {
    type: String,
  },
  qualification: {
    type: String,
  },
  position: {
    type: String,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
});

const careerApplicationModel = model("career-application", careerApplicationSchema);
module.exports = careerApplicationModel;

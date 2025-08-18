const { Schema, model } = require("mongoose");

const careerSchema = new Schema({
  title: {
    type: String,
  },
  slug: {
    type: String,
  },
  location: {
    type: String,
  },
  experience: {
    type: String,
  },
  // category: {
  //   type: String,
  //   enum: ["HR", "TELECALLER", "SALES", "IT", "DEVELOPER", "UI/UX"],
  // },
  salary: {
    type: String,
  },
  roll: {
    type: String,
  },
  skill: {
    type: String,
  },
  hrEmail: {
    type: String,
  },
  hrNumber: {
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

const careerModel = model("career", careerSchema);
module.exports = careerModel;

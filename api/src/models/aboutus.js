const { Schema, model } = require("mongoose");

const aboutSchema = new Schema({
  atHeading: {
    type: String,
  },
  atDetail: {
    type: String,
  },
  
  servicesId: [{
    type: Schema.Types.ObjectId,
    ref: "services",
  }],
  
  stepOneHeading: {
    type: String,
  },
  stepOneDetail: {
    type: String,
  },
  stepTwoHeading: {
    type: String,
  },
  stepTwoDetail: {
    type: String,
  },
  stepThreeHeading: {
    type: String,
  },
  stepThreeDetail: {
    type: String,
  },
 
  records: {
    type: Array,
  },
  industryId: [{
    type: Schema.Types.ObjectId,
    ref: "industries",
  }],
  

  blogsId: [
    {
      type: Schema.Types.ObjectId,
      ref: "blogs",
    },
  ],
  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
});

const aboutModel = model("aboutUs", aboutSchema);
module.exports = aboutModel;

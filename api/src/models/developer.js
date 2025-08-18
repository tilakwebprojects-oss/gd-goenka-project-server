const { Schema, model } = require("mongoose");

const developerSchema = new Schema({
  featureImage: {
    type: String,
  },
  heading: {
    type: String,
  },
  slug :{
    type: String
  },
  image: {
    type: String,
  },
  description: {
    type: String,
  },
  experience: {
    type: String
  },
  project:{
    type: String
  },
  city:{
    type:String
  },
  testHeading: {
    type: String,
  },
  testDescription: {
    type: String,
  },
  testimonialId: [
    {
      type: Schema.Types.ObjectId,
      ref: "testimonials",
    },
  ],
  propertyId: [{
    type: Schema.Types.ObjectId,
    ref: 'properties'
  }],
  propertyHeading: {
    type: String
  },
  propertySubHeading :{
    type :String
  },
  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  }
});

const developerModel = model("developer", developerSchema);
module.exports = developerModel;

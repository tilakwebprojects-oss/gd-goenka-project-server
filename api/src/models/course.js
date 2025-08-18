const { Schema, model } = require("mongoose");

const courseSchema = new Schema({

  featureImage: {
    type: String,
  },
  name: {
    type: String,
  },
  detailName: {
    type: String,
  },
  subHeading: {
    type: String,
  },

  courseCoverpoints: {
    type: Array,
  },

  courseImgOne: {
    type: String,
  },
  courseImgTwo: {
    type: String,
  },

  videoId: {
    type: String,
  },

  scopesDescription: {
    type: String,
  },
  scopesPoints: {
    type: Array,
  },

  coursehighlights: {
    type: Array,
  },
  courseDuration: {
    type: String,
  },
  courseEligibility: {
    type: String,
  },
  rating: {
    type: String,
  },

  academicsLogo: {
    type: String,
  },
  academicsLogoTwo: {
    type: String,
  },

  categoryIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "categories",
    },
  ],

  thumnailImage: {
    type: String,
  },

  slug: {
    type: String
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

const courseModel = model("course", courseSchema);
module.exports = courseModel;
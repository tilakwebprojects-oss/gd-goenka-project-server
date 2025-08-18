const { Schema, model } = require("mongoose");

const courseCategorySchema = new Schema({
  title: {
    type: String,
  },
  categoryimage: {
    type: String,
  },

  color: {
    type: String,
  },
  index: {
    type: Number,
  },
  // courseIds: [
  //   {
  //     type: Schema.Types.ObjectId,
  //     ref: "courses",
  //   },
  // ],
  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
});

const courseCategoryModel = model("course-category", courseCategorySchema);
module.exports = courseCategoryModel;

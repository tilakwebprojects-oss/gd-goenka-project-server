const { Schema, model } = require("mongoose");

const careerCategorySchema = new Schema(
  {
    category: {
      type: String,
    },
    jobids: [{
      type: Schema.Types.ObjectId,
      ref: "career",
    }],
    status: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const careerCategoryModel = model("career-category", careerCategorySchema);

module.exports = careerCategoryModel;

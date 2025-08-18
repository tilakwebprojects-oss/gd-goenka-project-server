const { Schema, model } = require("mongoose");

const developerCategorySchema = new Schema({
  title: {
    type: String,
  },
  developerId: [
    {
      type: Schema.Types.ObjectId,
      ref: "developers",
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

const developerCategoryModel = model("developer-category", developerCategorySchema);
module.exports = developerCategoryModel;

const { Schema, model } = require("mongoose");

const featureSchema = new Schema(
  {
    heading: {
      type: String,
    },
    subHeading: {
      type: String,
    },
    propertyId: [
      {
        type: Schema.Types.ObjectId,
        ref: "properties",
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
  },
  { timestamps: true }
);

const featureModel = model("feature", featureSchema);

module.exports = featureModel;

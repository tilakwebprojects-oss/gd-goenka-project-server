const { Schema, model } = require("mongoose");

const amenitiesSchema = new Schema({
  title: {
    type: String,
  },
  image: {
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

const amenityModel = model("amenity", amenitiesSchema);
module.exports = amenityModel;

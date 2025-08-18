const { Schema, model } = require("mongoose");

const subscriptionSchema = new Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },

  state: {
    type: String,
  },
  city: {
    type: String,
  },
  message: {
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

const subscriptionModel = model("subscription", subscriptionSchema);
module.exports = subscriptionModel;

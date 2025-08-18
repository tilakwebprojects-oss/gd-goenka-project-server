const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    name: {
        type: String,
    },
    image: {
        type: String,
    },
    shortDescription: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    showOnHomepage: {
      type: Boolean,
      default: false
  }
}, { timestamps: false });


const teamModel = model('team', modelSchema);
module.exports = teamModel;
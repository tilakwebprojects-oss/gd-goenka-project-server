const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    name: {
        type: String,
    },
    image: {
        type: String,
    },


    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const industrysModel = model('industry', modelSchema);
module.exports = industrysModel;
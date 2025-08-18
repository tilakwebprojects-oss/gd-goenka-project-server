const { Schema, model, } = require('mongoose');

const countrySchema = new Schema({
    img: {
        type: String
    },
    name: {
        type: String
    },
    code: {
        type: String
    },
    isDeleted: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });


const countryModel = model('country', countrySchema);
module.exports = countryModel;
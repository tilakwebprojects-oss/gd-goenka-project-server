const { Schema, model, Types, } = require('mongoose');

const stateSchema = new Schema({
    countryId: {
        type: Types.ObjectId,
        ref: "countries"
    },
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


const stateModel = model('state', stateSchema);
module.exports = stateModel;
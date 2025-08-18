const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    name: {
        type: String,
    },
    slug: {
        type: String,
    },
    code: {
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


const colorModel = model('color', modelSchema);
module.exports = colorModel;
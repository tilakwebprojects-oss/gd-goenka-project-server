const { Schema, model } = require('mongoose');

const brandDevSchema = new Schema({
    logoUrl: {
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
}, { timestamps: false });


const  brandDevModel = model('brandDev', brandDevSchema);
module.exports = brandDevModel;
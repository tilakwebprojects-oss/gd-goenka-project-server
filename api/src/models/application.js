const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    type: {
        type: String,
        enum: ["aboutus", "termcondition", "faq", "privacy-policy", "return-policy", "shipping-policy"]
    },
    data: {
        type: String,
        trim: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });

const application = model('application', modelSchema);

module.exports = application;
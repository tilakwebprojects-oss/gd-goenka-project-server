const { Schema, model } = require('mongoose');
const userSchema = new Schema({
    phone: {
        type: String,
        trim: true
    },
    name: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        trim: true
    },
    avatar: {
        type: String,
        trim: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female"],
        default: "Male"
    },
    type: {
        type: String,
        enum: ["regular", "guest"],
    },
    dob: {
        type: Date
    },
    dowa: {
        type: Date
    },
    status: {
        type: Boolean,
        default: true
    },
    refCode: {
        type: String,
        trim: true
    },
    signupThrough: {
        type: String,
        enum: ['Google', 'Facebook', 'Phone', 'Email'],
    },
    facebookId: {
        type: String,
        trim: true
    },
    provider: {
        type: String,
        trim: true
    },
    isDeleted: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

const userModel = model("User", userSchema);
module.exports = userModel;

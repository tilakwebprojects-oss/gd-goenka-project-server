const { Schema, model, Types, } = require('mongoose');
const userLoginSchema = new Schema({
    userId: {
        type: Types.ObjectId,
        ref: "user"
    },
    ip: {
        type: String,
        trim: true
    },
    otp: {
        value: {
            type: String
        },
        time: {
            type: Date
        }
    },
    dateTime: {
        type: Date
    }
}, { timestamps: true });

const userLoginModel = model('user_login', userLoginSchema);
module.exports = userLoginModel;
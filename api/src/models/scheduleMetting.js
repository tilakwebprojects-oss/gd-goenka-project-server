const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const querySchema = new Schema({
    name: {
        type: String,
        trim: true
    },
    phone: {
        type: String,
    },
    email: {
        type: String,
    },
    profession: {
        type: String,
    },
    location: {
        type: String,
    },

    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });
const MeetingModal = mongoose.model("metting", querySchema);
module.exports = MeetingModal;
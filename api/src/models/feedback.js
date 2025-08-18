const mongoose = require("mongoose");
const FeedbackSchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        email: {
            type: String,
        },
        phone: {
            type: String,
        },
        message: {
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
    },
    { timestamps: true }
);

const feedbackModel = mongoose.model("feedback", FeedbackSchema);
module.exports = feedbackModel;
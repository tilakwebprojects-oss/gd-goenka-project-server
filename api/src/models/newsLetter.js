const mongoose = require("mongoose");
const newsSchema = new mongoose.Schema(
    {
        email: {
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

const newsModel = mongoose.model("news_letter", newsSchema);
module.exports = newsModel;
const mongoose = require("mongoose");
const searchSchema = new mongoose.Schema(
    {
        searchGroup: {
            type: String,
        },
        categoryIds: [
            {
                type: mongoose.Types.ObjectId
            }
        ],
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

const searchModel = mongoose.model("popular_search", searchSchema);
module.exports = searchModel;
const mongoose = require("mongoose");
const SizeCategorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        code: {
            type: String,
        },
        labels: [
            {
                type: String
            }
        ],
        images: [
            {
                type: String
            }
        ],
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const sizeCategoryModel = mongoose.model("size-category", SizeCategorySchema);
module.exports = sizeCategoryModel;

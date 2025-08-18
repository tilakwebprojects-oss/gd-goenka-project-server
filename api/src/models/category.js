const mongoose = require("mongoose");
const categorySchema = new mongoose.Schema(
    {
        parentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category"
        },
        menuTitle: {
            type: String,
        },
        name: {
            type: String,
        },
        slug: {
            type: String
        },
        tags: [{
            type: String,
        }],
        isTop: {
            type: Boolean,
            default: false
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

const categoryModel = mongoose.model("category", categorySchema);
module.exports = categoryModel;

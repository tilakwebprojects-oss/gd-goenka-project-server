const mongoose = require("mongoose");
const SizeSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ["withCup", "withoutCup"],
        },
        number: {
            type: String
        },
        sizeCategoryId: {
            type: mongoose.Types.ObjectId,
            ref:"size-category"
        },
        code: {
            type: String,
        },
        cup: [
            {
                name: String,
                code: String,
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

const sizeModel = mongoose.model("size", SizeSchema);
module.exports = sizeModel;
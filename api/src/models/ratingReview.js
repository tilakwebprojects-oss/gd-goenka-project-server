const mongoose = require("mongoose");

const modelSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product"
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        },
        rating: {
            type: Number,
        },
        message: {
            type: String,
            trim: true
        },
        isDeleted: {
            type: Boolean,
            default: false,
        }
    },
    { timestamps: true }
);

const ratingReviewModel = mongoose.model("rating_review", modelSchema);
module.exports = ratingReviewModel;
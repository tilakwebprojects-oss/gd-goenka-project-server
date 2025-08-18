const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const schema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    },

}, { timestamps: true });

const whishlist = mongoose.model("wishlist", schema);
module.exports = whishlist;
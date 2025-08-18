const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
    },
    variantType: {
        type: String,
        enum:["pack-size","color"],
        trim: true,
    },
    packLabel: {
        type: String,
        trim: true
    },
    color: {
        type: String,
        trim: true
    },
    code: {
        type: String,
        trim: true,
        uppercase: true
    },
    colorUniqueCode: {
        type: String,
        trim: true
    },
    packUniqueCode: {
        type: String,
        trim: true
    },
    mrp: {
        type: Number
    },
    price: {
        type: Number
    },
    colorIds: [{
        type: mongoose.Types.ObjectId,
        ref: "color"
    }],
    thumbnailPicture: {
        type: String,
        trim: true
    },
    pictures: [
        {
            type: String,
            trim: true
        }
    ],
    shadePicture: {
        type: String,
        trim: true
    },
    status: {
        type: Boolean,
        default: true
    },
    isDefault: {
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });



const variantModel = mongoose.model("product_color", Schema);

module.exports = variantModel;
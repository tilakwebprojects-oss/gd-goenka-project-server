const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
    productId: { // done
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
    },
    productColorId: { // done
        type: mongoose.Schema.Types.ObjectId,
        ref: "product_color",
    },
    sizeId: { // done
        type: mongoose.Schema.Types.ObjectId,
        ref: "size",
    },
    cupSizeId: { // done
        type: mongoose.Schema.Types.ObjectId,
        ref: "size",
    },
    code: { // done
        type: String,
        trim: true,
        uppercase: true
    },
    inventory: { // done
        type: Number,
        default: 0
    },
    status: {
        type: Boolean,
        default: true
    },
    isDefault: { // done
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });



const variantModel = mongoose.model("product_color_size", Schema);

module.exports = variantModel;
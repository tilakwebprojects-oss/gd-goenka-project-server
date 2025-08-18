const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product_color",
    },
    productColorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product_color",
    },
    productColorSizeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product_color_size",
    },
    quantity: {
        type: Number,
        default: 1,
    }
}, { timestamps: true });

schema.pre('save', async function (next) {
    try {
        if (this.quantity <= 0) {
            await cartModel.remove({ _id: this._id });
        }
    } catch (err) {
        throw new Error('Error! Cart can not be updated');
    }
    return next();
});

const cartModel = mongoose.model("cart", schema);

module.exports = cartModel;

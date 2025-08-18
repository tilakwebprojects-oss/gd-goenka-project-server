const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "order"
    },
    status: {
        type: String
    }
}, { timestamps: true })

const OrderStatus = mongoose.model("order_status", schema);
module.exports = OrderStatus;
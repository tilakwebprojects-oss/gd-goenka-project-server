const mongoose = require("mongoose");
const orderStatusModel = require("./orderStatus");

const schema = new mongoose.Schema(
    {
        orderId: {
            type: String,
        },
        userId: {
            type: mongoose.Types.ObjectId,
            ref: "users",
        },
        addressId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "address",
        },
        deliveryBoyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "deliveryBoy",
        },
        deliveryTimeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "delivery",
        },
        deliveryTime: {
            startTime: {
                type: String,
            },
            endTime: {
                type: String,
            },
        },
        deliveryDate: {
            type: Date,
            timeZone: "Asia/Calcutta"
        },
        addressDetails: {
            type: String,
        },
        priceDetails: {
            mrp: {
                type: Number,
                default: 0,
            },
            price: {
                type: Number,
                default: 0,
            },
            gst: {
                type: Number,
                default: 0,
            },
            offerDiscount: {
                type: Number,
                default: 0,
            },
            couponDiscount: {
                type: Number,
                default: 0,
            },
            subTotal: {
                type: Number,
                default: 0,
            },
            shippingCharge: {
                type: Number,
                default: 0,
            },
            finalPrice: {
                type: Number,
                default: 0,
            }
        },
        useWallet: {
            type: Boolean,
            default: false
        },
        couponDetails: {
            _id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "coupon-discount",
            },
            code: {
                type: String,
            },
            discountValue: {
                type: Number,
            },
            discountType: {
                type: String,
            },
        },
        couponCode: {
            type: String,
            trim: true
        },
        razorpayPaymentId: {
            type: String,
        },
        razorpayOrderId: {
            type: String,
        },
        razorpaySignature: {
            type: String,
        },
        paymentMethod: {
            type: String,
            enum: ["cod", "payment-gateway"],
        },
        deliveryBoyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "deliveryBoy",
        },
        status: {
            type: String,
            enum: [
                "Initiated",
                "Confirmed",
                "Delivered",
                "Failed",
                "Pending",
                "Shipped",
                "Cancelled"
            ],
            default: "Initiated",
        },
        type: {
            type: String,
            enum: [
                "order",
                "return-order",
            ],
            default: "order",
        },
        paymentDetails: {
            type: String
        },
        orderNote: {
            type: String,
            trim: true
        }
    },
    { timestamps: true }
);

schema.post("save", async function () {
    try {
        await orderStatusModel.insertMany([
            { orderId: this._id, status: this.status },
        ]);
    } catch (err) {
        throw new Error(err);
    }
});

const Order = mongoose.model("order", schema);
module.exports = Order;

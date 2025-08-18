const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const couponCodeSchema = new Schema({
    userIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }],
    excludedUserIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }],
    categoryIds: [
        [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "category"
            }
        ]
    ],
    categoryParentIds: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category"
        }
    ],
    categoryChildrenIds: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category"
        }
    ],
    productIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    }],
    excludedProductIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    }],
    title: {
        type: String,
        trim: true
    },
    code: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    expiryDate: {
        type: Date
    },
    maxDiscountValue: {
        type: Number,
        default: 0
    },
    minimunOrderPrice: {
        type: Number,
        default: 0
    },
    discountValue: {
        type: Number
    },
    discountType: {
        type: String,
        enum: ["Flat", "Percent"],
        default: 'flat'
    },
    forFirstPurchase: {
        type: Boolean,
        default: false
    },
    status: {
        type: Boolean,
        default: true
    },
    hideForUser: {
        type: Boolean,
        default: false
    },
    noOfUses: {
        type: Number,
    },
    totalTimesCouponUsed: {
        type: Number,
    },
    isDeleted: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

couponCodeSchema.pre('save', function (next) {
    const docData = this;
    // if (!docData.isModified('categoryIds')) {
    //     return next();
    // }
    docData.categoryParentIds = Array.from(new Set(docData.categoryIds?.map(v => v?.[0])?.filter(v => v)));
    docData.categoryChildrenIds = Array.from(new Set(docData.categoryIds?.map(v => v?.[1])?.filter(v => v)));
    next();
});
const CouponDiscount = mongoose.model("coupon", couponCodeSchema);
module.exports = CouponDiscount;
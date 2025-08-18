const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const offerSchema = new Schema({
    productIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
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
    title: {
        type: String,
        trim: true
    },
    code: {
        type: String,
        trim: true
    },
    discountPercent: {
        type: Number,
        default: 0
    },
    startDate: {
        type: Date,
        default: Date.now()
    },
    endDate: {
        type: Date,
        default: Date.now()
    },
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
}, { timestamps: false });

offerSchema.pre('save', function (next) {
    const docData = this;
    // if (!docData.isModified('categoryIds')) {
    //     return next();
    // }
    docData.categoryParentIds = Array.from(new Set(docData.categoryIds?.map(v => v?.[0])?.filter(v => v)));
    docData.categoryChildrenIds = Array.from(new Set(docData.categoryIds?.map(v => v?.[1])?.filter(v => v)));
    next();
});
const offer = mongoose.model("offer", offerSchema);
module.exports = offer;
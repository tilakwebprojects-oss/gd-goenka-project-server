const mongoose = require("mongoose");
const schema = new mongoose.Schema({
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
    brandId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "brands"
    },
    attributeIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "attributes"
    }],
    name: {
        type: String,
        trim: true
    },
    slug: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    }
    ,
    sizeCategoryId: {
        type: mongoose.Types.ObjectId,
        ref: "size-category"
    },
    rating: {
        show: {
            type: Boolean,
            default: true
        },
        avg: {
            type: Number,
            default: 0
        },
        count: {
            type: Number,
            default: 0
        }
    },
    paymentMethods: [{
        type: String,
        enum: ["Online", "COD"]
    }],
    returnAvalible: {
        type: Boolean,
        default: false,
    },
    productCode: {
        type: String,
        trim: true
    },
    hsnCode: {
        type: String,
        trim: true
    },
    metaTitle: {
        type: String,
        trim: true
    },
    metaDescription: {
        type: String,
        trim: true
    },
    mostViewedIndex: {
        type: Number,
        default: 0
    },
    newArrivalIndex: {
        type: Number,
        default: 0
    },
    bestSellingIndex: {
        type: Number,
        default: 0
    },
    gst: {
        type: Number,
        default: 5
    },
    returnDays: {
        type: Number,
        default: 7
    },
    customOffers: [
        {
            noOfSetItems: Number,
            noOfSetItemsPrice: Number,
        }
    ],
    additionalInfo: [
        {
            title: String,
            info: String,
        }
    ],
    dimensions: {
        len: Number,
        height: Number,
        width: Number,
        unit: String
    },
    weight: {
        type: String,
    },
    weightUnit: {
        type: String,
    },
    groupShow: {
        type: Boolean,
        default: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

schema.pre('save', function (next) {
    const docData = this;
    // if (!docData.isModified('categoryIds')) {
    //     return next();
    // }
    docData.categoryParentIds = Array.from(new Set(docData.categoryIds.map(v => v?.[0])?.filter(v => v)));
    docData.categoryChildrenIds = Array.from(new Set(docData.categoryIds.map(v => v?.[1])?.filter(v => v)));
    next();
});

const Product = mongoose.model("product", schema);
module.exports = Product;
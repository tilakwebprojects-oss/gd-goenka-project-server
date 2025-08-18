const mongoose = require("mongoose");
const menuSchema = new mongoose.Schema(
    {
        index: {
            type: Number,
            default: 1
        },
        type: {
            type: String,
            enum: ["Offer", "Category", "Product Group", "Custom","Bogo"]
        },
        linkType: {
            type: String,
            enum: ["Single", "Dropdown", "Mega-Menu"]
        },
        title: {
            type: String,
        },
        customURL: {
            type: String,
            trim: true
        },
        tag: {
            type: String,
            trim: true
        },
        code: {
            type: String,
            trim: true
        },
        parentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "menu"
        },
        offerIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "offerIds"
        }],
        cascaderCategoryIds: [
            [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "category"
            }]
        ],
        categoryIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "category"
        }],
        bogoIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "BOGO"
        }],
        renderAttributes: {
            type: Boolean,
            default: false
        },
        attributeIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "product_attribute"
        }],
        status: {
            type: Boolean,
            trim: true
        },
        isDeleted: {
            type: Boolean,
            default: false,
        }
    },
    { timestamps: true }
);

menuSchema.pre('save', function (next) {
    const doc = this;
    if (!doc.isModified('cascaderCategoryIds')) {
        return next();
    }
    try {
        if (doc?.cascaderCategoryIds) {
            const flattenedIds = doc.cascaderCategoryIds?.reduce((acc, innerArray) => {
                innerArray.forEach(id => {
                    acc.add(id.toString());
                });
                return acc;
            }, new Set());
            const uniqueIds = Array.from(flattenedIds);
            doc.categoryIds = uniqueIds;
        }
        return next();
    } catch (error) {
        return next(error)
    }
});
const menuModel = mongoose.model("menu", menuSchema);
module.exports = menuModel;
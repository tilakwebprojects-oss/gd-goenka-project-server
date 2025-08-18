const mongoose = require("mongoose");
const homepageComponentSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ["Banner", "Offer 1", "Offer 2", "Offer 3", "Offer 4", "Offer 5", "Offer 6", "Product Group 1", "Product Group 2", "Product Group 3", "Product Group 4", "Product Group 5", "Product Group 6", "Product Group 7", "Product Group 8"]
    },
    index: {
        type: Number,
        default: 1
    },
    code: {
        type: String,
    },
    banners: [{
        url: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            trim: true,
            enum: ["Offer", "Category", "BOGO", "Product"]
        },
        bogoIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "bogo"
            }
        ],
        categoryIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "category"
            }
        ],
        offerIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "offer"
            }
        ],
        productIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "product"
            }
        ]
    }],
    offer1: {
        heading: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            subtitle: {
                type: String,
                trim: true
            },
            offerIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "offer"
            }]
        }]
    },
    offer2: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        centerImageUrl: {
            type: String,
            trim: true
        },
        info: [{
            position: {
                type: String,
                enum: ['Top Left', 'Bottom Left', 'Right', 'Center']
            },
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            linktitle: {
                type: String,
                trim: true
            },
            categoryIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "category"
            }]
        }]
    },
    offer3: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        discountHeading: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            offerIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "offer"
            }]
        }]
    },
    offer4: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        discountHeading: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            offerIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "offer"
            }]
        }]
    },
    offer5: {
        heading1: {
            type: String,
            trim: true
        },
        subHeading1: {
            type: String,
            trim: true
        },
        subHeading2: {
            type: String,
            trim: true
        },
        backgroundImgUrl: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            subTitle: {
                type: String,
                trim: true
            },
            offerIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "offer"
            }]
        }]
    },
    offer6: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        heading3: {
            type: String,
            trim: true
        },
        productsIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "products"
        }]
    },
    productGroup1: {
        bannerUrl: {
            type: String,
            trim: true
        },
        linkUrl: {
            type: String,
            trim: true
        },
    },
    productGroup2: {
        bannerUrl: {
            type: String,
            trim: true
        },
        linkUrl: {
            type: String,
            trim: true
        },
    },
    productGroup3: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        heading3: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            subTitle: {
                type: String,
                trim: true
            },
            categoryIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "category"
            }]
        }]
    },
    productGroup4: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        info: [{
            imageUrl: {
                type: String,
                trim: true
            },
            title: {
                type: String,
                trim: true
            },
            subTitle: {
                type: String,
                trim: true
            },
            categoryIds: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "category"
            }]
        }]
    },
    productGroup5: {
        heading1: {
            type: String,
            trim: true
        },
        heading2: {
            type: String,
            trim: true
        },
        heading3: {
            type: String,
            trim: true
        },
        heading4: {
            type: String,
            trim: true
        },
        heading5: {
            type: String,
            trim: true
        },
        productsIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "products"
        }]
    },
    productGroup6: {
        url: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            trim: true,
            enum: ["Offer", "Category", "BOGO", "Product"]
        },
        bogoIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "bogo"
            }
        ],
        categoryIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "category"
            }
        ],
        offerIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "offer"
            }
        ],
        productIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "product"
            }
        ]
    },
    productGroup7: {
        url: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            trim: true,
            enum: ["Offer", "Category", "BOGO", "Product"]
        },
        bogoIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "bogo"
            }
        ],
        categoryIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "category"
            }
        ],
        offerIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "offer"
            }
        ],
        productIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "product"
            }
        ]
    },
    productGroup8: {
        url: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            trim: true,
            enum: ["Product", `Category`]
        },
        orinetation: {
            type: String,
            trim: true,
            enum: ["horizontal", "vertical"]
        },
        productIds: [
            {
                type: mongoose.Types.ObjectId,
                ref: "product"
            }
        ],
        category: [
            {
                url: String,
                categoryIds: [{
                    type: mongoose.Types.ObjectId,
                    ref: "category"
                }]
            }
        ]
    },
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const authorModel = mongoose.model("homepage_component", homepageComponentSchema);
module.exports = authorModel;
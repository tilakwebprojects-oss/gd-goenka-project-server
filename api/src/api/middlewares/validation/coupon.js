const { Types } = require("mongoose");
const { check } = require("express-validator");
const { formValidation } = require("../others");
const couponModel = require("../../../models/coupon");
const orderModel = require("../../../models/order");
const productModel = require("../../../models/product");
const cartService = require("../../../services/cart");
const couponService = require("../../../services/coupon");
const { clearSearch, getDateWithoutTime } = require("../../../utilities/Helper");
const Response = require('../../../utilities/Response');
const httpStatusCodes = require("http-status-codes");
const _ = require('lodash');



const validations = {
    saveValidation: [

        check("title")
            .notEmpty().withMessage("Title is required"),

        check("code")
            .notEmpty().withMessage("Code is required.")
            .custom(async (value, { req }) => {
                const search = {
                    _id: req.body._id ? { $ne: Types.ObjectId(req.body._id) } : '',
                    slug: value,
                    isDeleted: false
                };
                clearSearch(search);
                const result = await couponModel.findOne({ ...search });

                if (result) {
                    throw new Error('This code is already exist for a coupon');
                }
            }),

        check("description")
            .notEmpty().withMessage("Description is required"),

        check("expiryDate")
            .notEmpty().withMessage("Choose a expiry date"),

        check("discountType")
            .notEmpty().withMessage("Discount type is required")
            .custom(async (value, { req, res }) => {
                if (value == "Percent") {
                    if (req.body.discountValue * 1 <= 0 || req.body.discountValue * 1 > 100) {
                        throw new Error('Please Enter Discount value between 1 to 100')
                    }

                }
            }),

        check("discountValue")
            .notEmpty().withMessage("Discount value is required")
            .isNumeric().withMessage("Please enter numeric value"),

        formValidation,
    ],
    firstTimeUserCouponCheck: async function (req, res, next) {
        try {
            const couponData = await couponModel.findOne({ code: req.body.couponCode, isDeleted: false, status: true, expiryDate: { $gte: new Date() } });
            if (couponData?._id) {
                if (couponData?.forFirstPurchase) {
                    const orderData = await orderModel.findOne({ userId: Types.ObjectId(req.__cuser._id) })
                    if (!orderData?._id) {
                        next();
                    } else {
                        throw new Error("Selected Coupon Is only for First Time Purchasers");
                    }
                } else {
                    next();
                }
            } else {
                throw new Error("Invalid Coupon Code.");
            }
        } catch (e) {
            Response.fail(res, e, httpStatusCodes.StatusCodes.BAD_REQUEST);
        }
    },
    validateCoupon: async function (req, res, next) {
        try {
            const couponData = await couponModel.findOne({ code: req.body.couponCode, isDeleted: false, status: true, expiryDate: { $gte: new Date() } });
            if (couponData?._id) {
                const userCart = (await cartService?.cartListForFront({ userId: req.__cuser._id }))?.data;
                // const cartProductIds = userCart?.map(x => x.productId);
                if (couponData?.productIds?.length > 0) {
                    const invalidProducts = userCart?.filter(x => !couponData?.productIds?.includes(x?.productId));
                    if (invalidProducts?.length > 0) {
                        throw new Error(`'${invalidProducts[0]?.productName}' need to be removed if you want to apply coupon. As applied coupon is not available on this product.`)
                    }
                } else if (couponData?.categoryIds?.length > 0) {
                    const invalidProducts = (await Promise.all(userCart?.map(async (v) => {
                        const product = await productModel.findOne({ slug: v?.productSlug });
                        if ((_.intersection(couponData?.categoryChildrenIds?.map(v => v.toString()), product.categoryChildrenIds.map(v => v.toString())))?.length === 0) {
                            return v;
                        } else {
                            return null;
                        }
                    })))?.filter(v => !_.isNull(v));
                    if (invalidProducts?.length > 0) {
                        throw new Error(`'${invalidProducts[0]?.productName}' need to be removed if you want to apply coupon. As applied coupon is not available on this product.`)
                    }
                }
                if (couponData.excludedProductIds) {
                    const uniqueCartItems = Array.from(new Set(userCart.map(v => v.productId)));
                    const excludedProductIds = couponData.excludedProductIds?.map(v => v.toString());
                    const intersectedElements = _.intersection(uniqueCartItems, excludedProductIds);

                    if (intersectedElements.length && intersectedElements.length === uniqueCartItems.length) {
                        throw new Error('This coupon is not available on any product from your cart');
                    }
                }
                next();
            } else {
                throw new Error("Invalid Coupon Code.");
            }
        } catch (e) {
            Response.fail(res, e, httpStatusCodes.StatusCodes.BAD_REQUEST);
        }
    },
};

module.exports = validations;


const { check } = require("express-validator");
const { formValidation } = require("../others");
const bogoModel = require("../../../models/BOGO");

const validations = {
    BogoValidation: [

        check("minQuantity")
            .notEmpty().withMessage("Min Quantity is required"),
        check("freeQuantity")
            .notEmpty().withMessage("Free Quantity is required"),
        check("productIds")
            .isArray().notEmpty().withMessage("Product Ids is required")
            .custom(async (value, { req }) => {
                try {
                    const bogoData = await bogoModel.find({ isDeleted: false, status: true });
                    bogoData.forEach(v => {
                        const alreadyInBOGOProductIds = v.productIds.map(v => v.toString());
                        value.forEach(vv => {
                            if (alreadyInBOGOProductIds.includes(vv.toString()) && v._id.toString() !== req.body._id) {
                                throw new Error("Some choosed product are already in '" + v.title + "' BOGO")
                            }
                        })
                    })
                } catch (error) {
                    throw new Error(error);
                }
            }),
        check("title")
            .notEmpty().withMessage("Title is required"),
        check("slug")
            .notEmpty().withMessage("Slug is required")
            .custom(async (value, { req }) => {
                try {
                    const bogoData = await bogoModel.findOne({ isDeleted: false, status: true, slug: value });
                    if (bogoData?._id && bogoData._id.toString() !== req.body._id) {
                        throw new Error("Slug Already in Used for this BOGO '" + bogoData.title + "'");
                    }
                } catch (error) {
                    throw new Error(error);
                }
            }),

        formValidation,
    ],
};

module.exports = validations;

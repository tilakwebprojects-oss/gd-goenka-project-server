const { check } = require("express-validator");
const { formValidation } = require("../others");
const categoryModel = require("../../../models/category");
const headingModel = require("../../../models/Headings");

const validations = {
    headingValidation: [
        check("title")
            .trim()
            .notEmpty().withMessage("Title is required"),

        check("type")
            .notEmpty().withMessage("Type is required")
            .custom(async (value, { req }) => {
                const data = await headingModel.findOne({ type: value, isDeleted: false });
                if (data?._id && data?._id.toString() !== req.body?._id) {
                    throw new Error("This section heading already exist.");
                }
            }),
        formValidation,
    ]
};

module.exports = validations;

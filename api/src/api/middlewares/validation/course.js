const { check } = require('express-validator');
const { Types } = require("mongoose");
const authorModel = require('../../../models/author');
const courseModel = require('../../../models/course');
const { formValidation } = require('../others');

const validations = {
    courseValidation: [
        check("slug")
            .trim().notEmpty().withMessage("Slug is required.")
            .custom(async (value, { req }) => {
                const body = req.body;
                const result = await courseModel.findOne({ slug: value, isDeleted: false });
                if (result && result._id != req.body._id) {
                    throw new Error("This slug already exists");
                }
            }),

        check("featureImage")
            .notEmpty().withMessage('Feature Image is required'),

        check("thumnailImage")
            .notEmpty().withMessage('Thumnail Image Image is required'),

        check("name")
            .trim()
            .notEmpty().withMessage('name is required'),

        check("categoryIds")
            .notEmpty().withMessage("Category Category is required.")
            .custom((value) => {
                // Check if it's an array or a single value
                const ids = Array.isArray(value) ? value : [value];
                for (const id of ids) {
                    if (!Types.ObjectId.isValid(id)) {
                        throw new Error(`Invalid category ID: ${id}`);
                    }
                }
                return true; // Validation passed
            }),

        formValidation
    ]

}

module.exports = validations;
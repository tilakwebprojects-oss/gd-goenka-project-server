const { check } = require('express-validator');
const { formValidation } = require('../others');
const model = require("../../../models/sizeCategory")
const validations = {
    sizeCategoryValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Name is required.'),
        check('labels')
            .notEmpty().withMessage('Label is required.'),
        check('code')
            .trim()
            .notEmpty().withMessage('Please enter code.')
            .custom(async (value, { req }) => {
                const data = await model.findOne({ code: value, isDeleted:false });
                if (data?._id && data?._id.toString() !== req.body?._id) {
                    throw new Error("A Code is Already Exists in Size Category.");
                }
            }),

        formValidation
    ]
};

module.exports = validations;
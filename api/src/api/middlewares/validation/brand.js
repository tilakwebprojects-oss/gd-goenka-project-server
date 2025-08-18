const { check } = require('express-validator');
const { formValidation } = require('../others');
const brandService = require('../../../services/brand');

const validations = {
    brand_validation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter name'),

        check('code')
            .trim()
            .notEmpty().withMessage('Please enter code')
            .custom(async (value, { req }) => {
                const { data: [firstData] } = await brandService.list({ code: value });
                if (firstData) {
                    if (firstData._id != req.body._id) {
                        throw new Error("This code is already used for a brand");
                    }
                }
            }),

        check('logoUrl')
            .notEmpty().withMessage('Please upload logo'),

        formValidation
    ]
};

module.exports = validations;
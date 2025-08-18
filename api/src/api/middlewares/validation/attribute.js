const { check } = require('express-validator');
const { formValidation } = require('../others');
const attributeService = require('../../../services/attribute');

const validations = {
    attributeValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter attribute name'),

        check('code')
            .trim()
            .notEmpty().withMessage('Please enter attribute code')
            .isSlug().withMessage('Attribute code is not valid')
            .custom(async (value, { req }) => {
                const { data: [firstData] } = await attributeService.list({ code: value });
                if (firstData) {
                    if (firstData._id != req.body._id) {
                        throw new Error('This code is already used for an attribute');
                    }
                }
            }),

        check('description')
            .trim()
            .notEmpty().withMessage('Please enter description of the attribute'),

        formValidation
    ]
};

module.exports = validations;
const { check } = require('express-validator');
const { formValidation } = require('../others');
const sizeService = require('../../../services/size');

const validations = {
    sizeValidation: [
        check('number')
            .trim()
            .notEmpty().withMessage('Please enter size number'),
        check('sizeCategoryId')
            .trim()
            .notEmpty().withMessage('Please choose size category'),

        check('code')
            .trim()
            .notEmpty().withMessage('Please enter code')
            .custom(async (value, { req }) => {
                const { data: [firstData] } = await sizeService.list({ code: value });
                if (firstData) {
                    if (firstData._id != req.body._id) {
                        throw new Error("This code is already used for a size");
                    }
                }
            }),

        check('type')
            .trim()
            .isIn(["withCup", "withoutCup"]).withMessage("Type should be from 'With Cup' and 'Without Cup'")
            .notEmpty().withMessage('Please select type'),

        check("cup.*.name")
            .trim()
            .optional()
            .notEmpty().withMessage('Please enter cup name'),

        check("cup.*.code")
            .trim()
            .optional()
            .notEmpty().withMessage('Please enter cup code'),

        check("cup")
            .custom(async (value) => {
                if (value.length && value.length !== new Set(value?.map(v => v.code)).size) {
                    throw new Error("Cup codes should be not be identical")
                }
            }),

        formValidation
    ]
};

module.exports = validations;
const { check } = require('express-validator');
const { formValidation } = require('../others');
const sizeService = require('../../../services/size');
const shadeModel = require('../../../models/color');

const validations = {
    shadeValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter Shade number'),
        // check('code')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Code '),

        check('slug')
            .trim()
            .notEmpty().withMessage('Please enter slug')
            .custom(async (value, { req }) => {
                const data = await shadeModel.findOne({ code: value });
                if (data?._id && data._id.toString() !== req.body._id) {
                    throw new Error("This slug is already used for a shade");
                }
            }),

        check('image')
            .trim()
            .notEmpty().withMessage('Please Upload Shade Image'),

        formValidation
    ]
};

module.exports = validations;
const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {
    centerValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter name'),

        check('location')
            .trim()
            .notEmpty().withMessage('Please enter location'),

        // check('latitude')
        //     .notEmpty().withMessage('Please enter latitude')
        //     .isNumeric().withMessage('latitude must be a number '),


        // check('longitude')
        //     .notEmpty().withMessage('Please enter longitude')
        //     .isNumeric().withMessage('longitude must be a number '),



        // check('code')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Code '),

        // check('slug')
        //     .trim()
        //     .notEmpty().withMessage('Please enter slug')
        //     .custom(async (value, { req }) => {
        //         const data = await typeModel.findOne({ code: value });
        //         if (data?._id && data._id.toString() !== req.body._id) {
        //             throw new Error("This slug is already used for a shade");
        //         }
        //     }),



        formValidation
    ]
};

module.exports = validations;
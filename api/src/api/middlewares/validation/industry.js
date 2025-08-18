const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {
    industryValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter name'),

        check('image')
            .notEmpty().withMessage('Please upload image'),
        // check('message')
        //     .notEmpty().withMessage('Please upload Message'),

            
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
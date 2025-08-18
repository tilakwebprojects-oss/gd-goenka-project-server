const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {
    queryvalidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please provide your name'),

            check("phone")
            .trim()
            .notEmpty().withMessage("Phone number is required")
            // .isNumeric().withMessage("Phone number should be of type numeric")
            .isLength({ min: 10, max: 10 }).withMessage("Phone number should be of length 10"),
           

        // check('email')
        //     .trim()
        //     .notEmpty().withMessage('Please provide your email')
        //     .isEmail().withMessage('Please enter valid email'),

        // check('message')
        //     .trim()
        //     .notEmpty().withMessage('Please provide your message'),

        formValidation
    ]
};

module.exports = validations;
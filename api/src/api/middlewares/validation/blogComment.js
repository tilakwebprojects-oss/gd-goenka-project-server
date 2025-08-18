const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {
    blogCommentValidation: [
        check('blogId')
            .notEmpty().withMessage('Choose a Blog'),
        check('name')
            .trim()
            .notEmpty().withMessage('Name is required'),
        check('email')
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Email is not valid'),
        check('phone')
            .optional()
            .isNumeric({ min: 10, max: 10 }).withMessage("Please enter valid Phone number")
            .custom((value) => {
                if (value.length !== 10) {
                    return Promise.reject("Phone number should be 10 digits");
                } else {
                    return true;
                }
            }),
        check('comment')
            .trim()
            .notEmpty().withMessage('Comment is required'),
        check('website')
            .trim()
            .optional()
            .isURL().withMessage("Please enter valid URL"),




        formValidation
    ]

}

module.exports = validations;
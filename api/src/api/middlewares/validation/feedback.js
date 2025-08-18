const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {

    feedback: [

        check("name")
            .notEmpty().withMessage("Name is required."),

        check("email")
            .notEmpty().withMessage("Email is required.")
            .isEmail().withMessage("Please fill valid email"),
        check("phone")
            .notEmpty().withMessage("Phone is Required.")
            .isNumeric().withMessage("Phone number should be number value")
            .isLength({ min: 10, max: 10 })
            .withMessage("Please enter valid phone number"),
        check("message")
            .notEmpty().withMessage("Message is required."),

        formValidation
    ],

}

module.exports = validations;
const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {

    news: [

        check("email")
            .notEmpty().withMessage("Please enter your emailid")
            .isEmail().withMessage("Please enter a valid email"),

        formValidation
    ],

}

module.exports = validations;
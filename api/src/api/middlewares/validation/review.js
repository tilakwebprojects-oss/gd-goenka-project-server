const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {

    review: [

        check("message")
            .notEmpty().withMessage("Please write your review."),

        formValidation
    ],

}

module.exports = validations;
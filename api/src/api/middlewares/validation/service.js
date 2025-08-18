const { check } = require('express-validator');
const { Types } = require("mongoose");
const authorModel = require('../../../models/author');
const blogModel = require('../../../models/blog');
const { formValidation } = require('../others');

const validations = {
    Validation: [
       

            
        check("index")
            .trim()
            .notEmpty().withMessage('Index is required'),
       

        formValidation
    ]

}

module.exports = validations;
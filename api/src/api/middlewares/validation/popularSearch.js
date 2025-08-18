const { check } = require('express-validator');
const { formValidation } = require('../others');

const validations = {
    search: [
        check('searchGroup')
            .notEmpty().withMessage('Tab Name is required'),
        check('categoryIds')
            .isArray()
            .notEmpty().withMessage('Choose some categories'),
        formValidation
    ]
};

module.exports = validations;
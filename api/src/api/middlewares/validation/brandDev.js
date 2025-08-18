const { check } = require('express-validator');
const { formValidation } = require('../others');
const brandService = require('../../../services/brand');

const validations = {
    brandDev_validation: [
       

        check('logoUrl')
            .notEmpty().withMessage('Please upload logo'),

        formValidation
    ]
};

module.exports = validations;
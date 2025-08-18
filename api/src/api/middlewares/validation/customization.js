const { check } = require('express-validator');
const { formValidation } = require('../others');
const model = require("../../../models/homepageCustomization")
const validations = {
    home_page_validation: [
        check('code')
            .trim()
            .notEmpty().withMessage('Please enter code')
            .custom(async (value, { req }) => {
                const data = await model.find({ code: value });
                if (data._id != req.body._id && data?._id) {
                    throw new Error("This code is already used for a component");
                }
            }),
        formValidation
    ]
};

module.exports = validations;
const { check } = require('express-validator');
const { formValidation } = require('../others');
const model = require("../../../models/author")

const validations = {
    authorValidation: [
        check('name')
            .trim()
            .notEmpty().withMessage('Please enter name')
            .custom(async (value, { req }) => {
                const data = await model.findOne({ name: value, isDeleted: false });
                if (data?._id && data?._id.toString() !== req.body?._id) {
                    throw new Error("An Author with same name already exists");
                }
            }),

        // check('avatar')
        //     .notEmpty().withMessage('Please upload avatar'),

        formValidation
    ]
};

module.exports = validations;
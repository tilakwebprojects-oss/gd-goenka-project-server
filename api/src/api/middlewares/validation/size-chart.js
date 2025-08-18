const { check } = require('express-validator');
const { formValidation } = require('../others');
const model = require("../../../models/sizeChart")
const validations = {
    sizeChartValidation: [
        // check('underBustInCm')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Under Bust In Cm'),
        // check('underBustInInch')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Under Bust In Inches.'),
        // check('overBustInCm')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Over Bust In Cm'),
        // check('overBustInInch')
        //     .trim()
        //     .notEmpty().withMessage('Please enter Over Bust In Inches.'),
        check('sizeCategoryId')
            .trim()
            .notEmpty().withMessage('Please choose Size Category.'),
            // .custom(async (value, { req }) => {
            //     const data = await model.findOne({ size: value, isDeleted:false });
            //     if (data?._id && data?._id.toString() !== req.body?._id) {
            //         throw new Error("A Size Already Exists");
            //     }
            // }),

        formValidation
    ]
};

module.exports = validations;
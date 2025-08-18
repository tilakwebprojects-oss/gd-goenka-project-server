const { check } = require("express-validator");
const { formValidation } = require("../others");
const productService = require('../../../services/product copy');
const brandService = require('../../../services/brand');

const validations = {
    productValidation: [
       

        

        check("name")
            .trim()
            .notEmpty().withMessage("Name is required"),

       

        check('slug')
            .trim()
            .notEmpty().withMessage('Please enter slug')
            .isSlug().withMessage("Slug is not valid")
            .custom(async (value, { req }) => {
                const { data: [firstData] } = await productService.list({ slug: value });
                if (firstData) {
                    if (firstData._id != req.body._id) {
                        throw new Error("This slug is already used for a product");
                    }
                }
            }),

       



        formValidation,
    ],
};

module.exports = validations;

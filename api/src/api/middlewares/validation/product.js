const { check } = require("express-validator");
const { formValidation } = require("../others");
const productService = require('../../../services/product');
const brandService = require('../../../services/brand');

const validations = {
    productValidation: [
        

        check("name")
            .trim()
            .notEmpty().withMessage("Name is required"),

        formValidation,
    ],
};

module.exports = validations;

const { check } = require("express-validator");
const { formValidation } = require("../others");


const validations = {
    Validation: [
        check("userId")
            .notEmpty().withMessage("Name is required"),

        check("productId")
            .notEmpty().withMessage("Product is required"),

        check("quantity")
            .isInt({ min: 1, max: 20 }).withMessage('Quantity must be numeric and between 1 to 20'),

        formValidation,
    ],

    validationFront: [

        // check("productId")
        //     .notEmpty().withMessage("You are not choosing any product"),

        // check("productColorId")
        //     .notEmpty().withMessage("Choose a product color"),

        check("productColorSizeId")
            .notEmpty().withMessage("Choose a product color size"),

        check("quantity")
            .optional()
            .isInt({ min: 0, max: 20 }).withMessage('Maximum quantity should be 20'),

        formValidation,
    ],

    cartProductsValidation: async (req, res, next) => {
		try {
			

		} catch (e) {
			Logger.error("Cart Checkout Middlewaree Failed : ", e);
			Response.fail(
				res,
				"Internal server error",
				HttpStatus.StatusCodes.INTERNAL_SERVER_ERROR
			);
		}
	},
};

module.exports = validations;

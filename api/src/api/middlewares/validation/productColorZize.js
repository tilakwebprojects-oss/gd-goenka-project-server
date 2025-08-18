const { check } = require("express-validator");
const { formValidation } = require("../others");
const productColorSizeService = require("../../../services/productColorZize");

const validations = {
	colorSizeValidation: [
		check("productId")
			.trim()
			.notEmpty().withMessage("Seems you are not on 'Add' / 'Edit' page"),

		check("productColorId")
			.trim()
			.notEmpty().withMessage("Seems you are not going through product color"),


		check("inventory")
			.trim()
			.notEmpty().withMessage("Inventory is required")
			.isInt({ min: 0 }).withMessage("Inventory should be numeric and cannot be negative"),

		check('code')
			.trim()
			.notEmpty().withMessage('Please enter code')
			.custom(async (value, { req }) => {
				value = value.toUpperCase();
				const { data: [firstData] } = await productColorSizeService.list({ code: value });
				if (firstData) {
					if (firstData._id != req.body._id) {
						throw new Error("This code is already used for a size");
					}
				}
			}),

		check("sizeId")
			.trim()
			.notEmpty().withMessage('Please choose a size for product'),

		// check("cupSizeId")
		// 	.trim()
		// 	.notEmpty().withMessage('Please choose a cup size for product'),

		formValidation,
	],
};

module.exports = validations;

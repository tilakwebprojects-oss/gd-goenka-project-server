const { check } = require("express-validator");
const { formValidation } = require("../others");
// const productColorService = require("../../../services/productColor");
const ProductColor = require("../../../models/productColor");
const { Types } = require("mongoose");
const validations = {
	colorValidation: [
		check("productId")
			.notEmpty().withMessage("Please choose product"),

		check("variantType")
			.notEmpty().withMessage("Please select a variant")
			.custom(async (value, { req }) => {
				const body = req.body;
				if (value === "pack-size") {
					if (!body.packLabel) {
						throw new Error("Pack Label is required.")
					}

					if (!body.packUniqueCode) {
						throw new Error("Pack Unique Code is required")
					} else {
						const data = await ProductColor.findOne({ packUniqueCode: value });
						if (data?._id && data?._id.toString() !== req.body?._id) {
							throw new Error("A Pack already exits with this Unique Pack Code");
						}
					}
				} else if (value === "color") {
					if (!req.body.code && !req.body.shadePicture) {
						throw new Error("Please provide either color code or shade picture");
					}
					// For Color Unique Code:
					if (req.body.colorUniqueCode) {
						const data = await ProductColor.findOne({ colorUniqueCode: req.body.colorUniqueCode });
						if (data?._id && data?._id.toString() !== req.body?._id) {
							throw new Error("A Color already exits with this Unique Color Code");
						}
					} else {
						throw new Error("Color Unique Code is required")

					}
					// For Color Ids
					if (!body.colorIds) {
						throw new Error("Please Select a Color")
					}
				}

				const existingColors = await ProductColor.find({ productId: Types.ObjectId(body.productId), variantType: { $exists: true } });
				if (existingColors?.length) {
					const data = existingColors.find(x => x.variantType === value);
					if (!data?._id) {
						throw new Error("Please maintain product variant type same if 'color' is selected for other's then select same for this variant also or vice versa. Only 1 type of variant type is allowed for a product. ")
					}
				}
			}),

		check("mrp")
			.trim()
			.notEmpty().withMessage('Please fill MRP')
			.isNumeric({ min: 0 }).withMessage("Minimum value cannot be negative"),
		check("price")
			.trim()
			.notEmpty().withMessage('Please fill Selling Price')
			.isNumeric({ min: 0 }).withMessage("Minimum value cannot be negative")
			.custom(async (value, { req }) => {
				if (Number(req.body.mrp) < Number(value)) {
					throw new Error("Selling Price need to be smaller than MRP.");
				}
			}),
		// check('code')
		// 	.trim()
		// 	// .notEmpty().withMessage('Please pick color from color picker')
		// 	.custom(async (value, { req }) => {

		// 		if (!req.body.code && !req.body.shadePicture) {
		// 			throw new Error("Please provide either color code or shade picture");
		// 		}
		// 		// value = value.toUpperCase();
		// 		// const { data: [firstData] } = await productColorService.list({ code: value, productId: req.body.productId });
		// 		// if (firstData) {
		// 		// 	if (firstData._id != req.body._id) {
		// 		// 		throw new Error("Color code is already used for a color");
		// 		// 	}
		// 		// }
		// 	}),
		// check("colorUniqueCode")
		// 	.trim()
		// 	.notEmpty().withMessage("Unique Color Code is required")
		// 	.custom(async (value, { req }) => {
		// 		const data = await ProductColor.findOne({ colorUniqueCode: value });
		// 		if (data?._id && data?._id.toString() !== req.body?._id) {
		// 			throw new Error("A Color already exits with this Unique Color Code");
		// 		}
		// 	}),
		// check("thumbnailPicture")
		// 	.trim()
		// 	.notEmpty().withMessage("Please upload thumbnail picture"),

		// check("shadePicture")
		// 	.trim()
		// 	.notEmpty().withMessage("Please upload shade picture"),

		check("pictures")
			.notEmpty().withMessage("Please upload pictures")
			.isArray().withMessage("Pictures data is not in valid format"),

		check("pictures.*")
			.notEmpty().withMessage("Please upload pictures")
			.isURL().withMessage("Uploaded picture url is not valid"),

		formValidation,
	],
};

module.exports = validations;

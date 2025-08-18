const { check } = require("express-validator");
const { formValidation } = require("../others");
const offerService = require("../../../services/offer");
const HttpStatus = require('http-status-codes');
const Response = require('../../../utilities/Response');


const validations = {
    saveValidation: [

        check("title")
            .trim()
            .notEmpty().withMessage("Title is required."),

        check("code")
            .notEmpty().withMessage("Code is required")
            // .isSlug().withMessage("Provide a valid code")
            .custom(async (value, { req }) => {
                const { data: [firstData] } = await offerService.list({ code: value });
                console
                if (firstData) {
                    if (firstData._id != req.body._id) {
                        throw new Error('This code is already used for an offer');
                    }
                }
            }),

        check("discountPercent")
            .trim()
            .notEmpty().withMessage("Discount percentage is required")
            .isNumeric().isFloat({ min: 1, max: 99 }).withMessage("Please enter discount percentage between 1 to 99"),

        check("startDate")
            .trim()
            .notEmpty().withMessage("Start date is required"),

        check("endDate")
            .trim()
            .notEmpty().withMessage("End date is required"),

        // check("productIds")
        //     .notEmpty().withMessage("Please choose atleast one product"),

        formValidation,
    ],


    offerProductValidation: async (req, res, next) => {
        try {
            const { data } = await offerService.list({ isAll: 1, productId: req.body.productIds, startDate: req.body.startDate, endDate: req.body.endDate });
            if (data.length && !data.find(v => v._id?.toString() === req.body._id)) {
                throw new Error("One product already exist for an offer");
            }else{
                next();
            }
        } catch (err) {
            Response.fail(res, err.message, HttpStatus.StatusCodes.BAD_REQUEST);
        }
    }, formValidation
};
module.exports = validations;
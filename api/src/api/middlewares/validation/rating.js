const { formValidation } = require("../others");
const ratingReviewService = require('../../../services/ratingReview');
const HttpStatus = require('http-status-codes');
const { check } = require("express-validator");

const validations = {

    formValidation:  [

        check("productId")
            .trim()
            .notEmpty().withMessage("Seems you are not on product details page"),

        formValidation,
    ],

    checkIfAlreadySubmitted: async (req, res, next) => {
        try {
            const { data: [firstData] } = await ratingReviewService.list({ userId: req.__cuser._id, productId: req.body.productId });
            if(firstData && firstData.message && firstData.rating){
                const err = new Error("You have already submitted your review and rating");
                err.code = HttpStatus.StatusCodes.BAD_REQUEST;
                err.status = HttpStatus.StatusCodes.BAD_REQUEST;
                throw err;
            }
            next();

        } catch (e) {
            next(e);
        }
    },
}

module.exports = validations;
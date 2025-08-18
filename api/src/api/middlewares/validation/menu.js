const { check } = require('express-validator');
const { formValidation } = require('../others');
const model = require('../../../models/menu');
const { Types } = require('mongoose');

const validations = {
    menuValidation: [
        check('index')
            .trim().notEmpty().withMessage('Index is required.'),

        check('code')
            .trim()
            .notEmpty().withMessage('Please enter menu item code')
            .isSlug().withMessage('code is not valid')
            .custom(async (value, { req }) => {
                const data = await model.findOne({ code: value });
                if (data?._id && !req.body?._id) {
                    throw new Error('This code is already used for a Menu Item');
                }
            }),
        check('linkType')
            .custom(async (value, { req }) => {
                const body = req.body;
                if (value === "Single") {

                    if (!body.categoryIds?.length && !body.offerIds?.length && !body.categoryIds?.length && !body.customURL && !body.bogoIds?.length) {
                        throw new Error('Please choose Menu type and category or offer for this Single Link');
                    }
                }
            }),
        check('parentId')
            .custom(async (value, { req }) => {
                if (value) {
                    const body = req.body;
                    const data = await model.findOne({ parentId: Types.ObjectId(value) });
                    if (!body.cascaderCategoryIds?.length && !body.offerIds?.length && !body.cascaderCategoryIds?.length && !body.bogoIds?.length) {
                        throw new Error('Please choose type and category or offer for this sub menu item');

                    }

                }
            }),
        check('renderAttributes')
            .custom(async (value, { req }) => {
                if (value === true) {
                    const body = req.body;
                    if (!body.attributeIds?.length) {
                        throw new Error('Please choose Attributes');

                    }

                }
            }),

        formValidation
    ]
};

module.exports = validations;
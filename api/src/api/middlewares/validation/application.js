const { check } = require('express-validator');
const { formValidation } = require('../others');
var phoneNum = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

const validations = {
    contactUsValidation: [
        check('type')
            .notEmpty().withMessage('Type is required.'),
        check('value')
            .notEmpty().withMessage('Application value is required.')
            .custom(async (value, { req }) => {
                if (req.body.type === 'whatsapp') {
                    if (value.match(phoneNum)) {

                    } else {
                        throw new Error('Invalid whatsapp number')
                    }
                }
                else if (req.body.type === 'email') {
                    if (value.toLowerCase()
                        .match(
                            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                        )) {
                    } else {
                        throw new Error('Invalid email')
                    }
                }
                else if (req.body.type === 'phone') {
                    if (value.match(phoneNum)) {

                    } else {
                        throw new Error('Invalid phone number')
                    }
                }
            }),

        formValidation
    ],
    applicationValidation: [
        check('type')
            .notEmpty().withMessage('Type is required.'),
        check('data')
            .notEmpty().withMessage('Application value is required.'),

        formValidation
    ]
};

module.exports = validations;
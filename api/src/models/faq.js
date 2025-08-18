const { Schema, model } = require('mongoose')

const newSchema = new Schema({
    question: {
        type: String
    },
    answer: {
        type: String
    },
    status: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
})

const faqModel = model('faq', newSchema)
module.exports = faqModel
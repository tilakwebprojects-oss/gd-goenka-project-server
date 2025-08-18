const { Schema, model } = require('mongoose')

const pincodeSchema = new Schema({
    code: {
        type: String
    },
    daysToDeliver: {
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

const pincodeModel = model('pincode', pincodeSchema)
module.exports = pincodeModel
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const querySchema = new Schema({
    name: {
        type: String,
        trim: true
    },
    qualification: {
        type: String,
       
    },
    phone: {
        type: String,
    }, 
    type: {
        type: String,
        enum: ['web', 'landing', 'admissions']
    },
    courseCategory: {
        type: String,
    },
    course: {
        type: String,
    },
    state: {
        type: String,
    },
    centerName: {
        type: String,
    },
    email: {
        type: String,
    },
    pageUrl: {
        type: String,
    },
    companyName: {
        type: String,
    },
    message: {
        type: String,
    },
   
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });
const queryModel = mongoose.model("query", querySchema);
module.exports = queryModel;
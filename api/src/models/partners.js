const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const partnersSchema = new Schema({
    logo: {
        type: String,
    },
    
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });
const partnersModel = mongoose.model("partner", partnersSchema);
module.exports = partnersModel;
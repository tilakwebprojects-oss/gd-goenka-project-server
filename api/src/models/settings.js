const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const settingSchema = new Schema({
    type: {
        type: String,
        enum: [
            'facebook-link', 'twitter-link', 'linkedin-link', 'youtube-link', 'instagram-link', 
            'gstNo', 'invoice-address', 'delivery-charge', 'minimun-order-value','return-charge',"current-state-start-pincode","current-state-end-pincode"
        ]
    },
    value: {
        type: String
    }
}, { timestamps: false });
const settingModel = mongoose.model("setting", settingSchema);
module.exports = settingModel;
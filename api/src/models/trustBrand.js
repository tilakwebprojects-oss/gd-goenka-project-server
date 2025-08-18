const { Schema, model } = require('mongoose');

const modelSchema = new Schema({
    brandLogo:{
        type:String,
      },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const trustBrandModel = model('trustBrand', modelSchema);
module.exports = trustBrandModel;
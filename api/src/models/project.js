const mongoose = require("mongoose");
const schema = new mongoose.Schema({
    
    name: {
        type: String,
        trim: true
    },
    slug: {
        type: String,
        trim: true
    },
    
    state: {
        type: String,
        trim: true
    },
    typeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "types"
    },
    cityId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "cities"
    },
    stateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "states"
    },
    rooms: {
        type: String,
        trim: true
    },
    baths: {
        type: String,
        trim: true
    },
    built: {
        type: Date,
        
    },
    bed: {
        type: String,
        trim: true
    },
    size: {
        type: String,
        trim: true
    },
    garage: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    garden: {
        type: Boolean,
        default: false,
    },
    swimmingPool: {
        type: Boolean,
        default: false,
    },
    parking: {
        type: Boolean,
        default: false,
    },
    lakeView: {
        type: Boolean,
        default: false,
    },
    garageAmenities: {
        type: Boolean,
        default: false,
    },
    petFriendly: {
        type: Boolean,
        default: false,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });



const ProductC = mongoose.model("productC", schema);
module.exports = ProductC;
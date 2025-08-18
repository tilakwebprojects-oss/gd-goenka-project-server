const { Schema, model, Types } = require('mongoose');

const modelSchema = new Schema({
    parentId: {
        type: Types.ObjectId,
        ref: "type"
    },
    name: {
        type: String,
    },
    img: {
        type: String
    },
    slug: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: false });


const typeModel = model('type', modelSchema);
module.exports = typeModel;
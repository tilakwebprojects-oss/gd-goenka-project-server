const { Schema, model } = require("mongoose");

const homeSchema = new Schema({
    atHeading: {
        type: String,
    },
    atDetail: {
        type: String,
    },
    feature: {
        type: Array,
    },
    servicesId: [{
        type: Schema.Types.ObjectId,
        ref: "services",
    }],
    video: {
        type: String,
    },
    stepOneHeading: {
        type: String,
    },
    stepOneDetail: {
        type: String,
    },
    stepTwoHeading: {
        type: String,
    },
    stepTwoDetail: {
        type: String,
    },
    stepThreeHeading: {
        type: String,
    },
    stepThreeDetail: {
        type: String,
    },
    chooseUs: {
        type: Array,
    },
    records: {
        type: Array,
    },
    industryId: [{
        type: Schema.Types.ObjectId,
        ref: "industries",
    }],
    testimonialsId: [{
        type: Schema.Types.ObjectId,
        ref: "testimonials",
    }],

    blogsId: [
        {
            type: Schema.Types.ObjectId,
            ref: "blogs",
        },
    ],
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
});

const homeModel = model("home", homeSchema);
module.exports = homeModel;

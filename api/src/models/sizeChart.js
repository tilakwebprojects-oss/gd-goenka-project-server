const mongoose = require("mongoose");
const SizeChartSchema = new mongoose.Schema(
    {
        sizeCategoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'size-category',
        },
        rowData: mongoose.Schema.Types.Mixed,
        status: {
            type: Boolean,
            default: true,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const sizeChartModel = mongoose.model("size-chart", SizeChartSchema);
module.exports = sizeChartModel;
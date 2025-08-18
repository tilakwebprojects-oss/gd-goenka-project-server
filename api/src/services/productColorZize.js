const { Types } = require("mongoose");
const varianColorSizeModel = require("../models/productColorSize");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper");

class productColorSizeService {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await varianColorSizeModel.findOne({
                _id: _id
            });
            response.status = true;
            return response;
        } catch (error) {
            throw error
        }
    }
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                productId: query.productId ? Types.ObjectId(query.productId) : '',
                productColorId: query.productColorId ? Types.ObjectId(query.productColorId) : '',
                code: query.code ? query.code : '',
                status: query.status || query.forFront ? Boolean(query.status || query.forFront) : '',
                isDeleted: false
            };

            clearSearch(search);

            let $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: 'sizes',
                        localField: 'sizeId',
                        foreignField: '_id',
                        as: 'sizeDetails',
                        let: { cupSizeId: "$cupSizeId" },
                        pipeline: [
                            {
                                $project: {
                                    number: 1,
                                    code: 1,
                                    cup: {
                                        $filter: {
                                            input: "$cup",
                                            as: "v",
                                            cond: { $eq: ["$$v._id", "$$cupSizeId"] }
                                        }
                                    }
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: "$sizeDetails", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        productId: 1,
                        productColorId: 1,
                        sizeId: 1,
                        cupSizeId: 1,
                        code: 1,
                        inventory: 1,
                        isDefault: 1,
                        status: 1,
                        sizeNumber: "$sizeDetails.number",
                        cupNumber: { $first: "$sizeDetails.cup" },
                    }
                },
            ];

            response = await paginationAggregate(varianColorSizeModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await varianColorSizeModel.findById(_id) : new varianColorSizeModel();

            docData.productId = data.productId;
            docData.productColorId = data.productColorId;
            docData.sizeId = data.sizeId;
            docData.cupSizeId = data.cupSizeId;
            docData.code = data.code;
            docData.inventory = data.inventory;
            docData.status = data.status ?? docData.status;
            docData.isDefault = data.isDefault ?? docData.isDefault;

            await docData.save();

            response.data = docData;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async delete(ids) {
        const response = { status: false, ids: [] };
        try {
            if (Array.isArray(ids)) {
                await varianColorSizeModel.updateMany({ $or: [{ _id: { $in: ids } }, { parentId: { $in: ids } }] }, { isDeleted: true })
            } else if (typeof ids === "string") {
                await varianColorSizeModel.updateMany({ $or: [{ _id: ids }, { parentId: ids }] }, { isDeleted: true });
                response.id = ids
            }
            response.status = true;
            response.id = ids

            return response;
        } catch (error) {
            throw error;
        }
    }
    static async makeDefault(_id) {
        const response = { data: {}, status: false };
        try {

            const colorData = await varianColorSizeModel.findById(_id);

            await varianColorSizeModel.updateMany(
                { productId: colorData.productId, productColorId: colorData.productColorId, isDeleted: false },
                { isDefault: false }
            );
            await varianColorSizeModel.findByIdAndUpdate(
                _id,
                { isDefault: true }
            );

            response.data = { _id };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = productColorSizeService;
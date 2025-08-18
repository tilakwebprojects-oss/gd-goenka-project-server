const { Types } = require("mongoose");
const offerModel = require("../models/offer");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch, getDateWithoutTime } = require("../utilities/Helper")

class offerServices {

    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await offerModel.findOne({ _id, isDeleted: false });
            response.status = true;
            return response;
        } catch (error) {
            throw error
        }
    }

    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await offerModel.findById(_id) : new offerModel();

            docData.productIds = data.productIds;
            docData.categoryIds = data.categoryIds;
            docData.title = data.title;
            docData.code = data.code;
            docData.discountPercent = data.discountPercent;
            docData.startDate = data.startDate;
            docData.endDate = data.endDate;
            docData.status = data.status;
            await docData.save();

            response.data = docData;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                productIds: query.productId ? Array.isArray(query.productId) ? { $in: query.productId?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.productId) : '',
                status: query.status ? (query.status == 1 ? true : false) : "",
                title: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                /* 
                    $or: query.startDate && query.endDate ? [
                        {
                            $or: query.startDate && query.endDate ? [
                                {
                                    startDate: { $gte: getDateWithoutTime(new Date(query.startDate)) },
                                },
                                {
                                    endDate: { $lte: getDateWithoutTime(new Date(query.endDate)) },
                                },
                            ] : "",
                        },
                    ] : "",
                    $and: query.startDate && query.endDate ? [
                        {
                            startDate: { $gte: getDateWithoutTime(new Date(query.startDate)) }
                        },
                        {
                            endDate: { $lte: getDateWithoutTime(new Date(query.endDate)) }
                        }
                    ] : "",
                 */
                code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                isDeleted: false
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: 1 } },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'productIds',
                        foreignField: '_id',
                        as: 'productDetails',
                        pipeline: [
                            {
                                $project: {
                                    name: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $project: {
                        productIds: 1,
                        categoryIds: 1,
                        title: 1,
                        code: 1,
                        discountPercent: 1,
                        startDate: 1,
                        endDate: 1,
                        status: 1,
                        productDetails: 1
                    }
                },
            ];
            response = await paginationAggregate(offerModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async listFront(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Array.isArray(query._id) ? { $in: query._id?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query._id) : '',
                $or: [
                    { productIds: query.productId ? Array.isArray(query.productId) ? { $in: query.productId?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.productId) : '' },
                    { categoryChildrenIds: query.categoryChildrenIds ? Array.isArray(query.categoryChildrenIds) ? { $in: query.categoryChildrenIds?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.categoryChildrenIds) : '' },
                ],
                startDate: { $lte: getDateWithoutTime(new Date()) },
                endDate: { $gte: getDateWithoutTime(new Date(query.endDate)) },
                code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                status: true,
                isDeleted: false
            };

            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { priopirty: -1 } },
                {
                    $project: {
                        productIds: 1,
                        title: 1,
                        code: 1,
                        discountPercent: 1,
                        startDate: 1,
                        endDate: 1
                    }
                },
            ];
            response = await paginationAggregate(offerModel, $aggregate, $extra);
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
                await offerModel.updateMany({ _id: { $in: ids } }, { isDeleted: true });
            } else if (typeof ids === 'string') {
                await offerModel.findOneAndUpdate({ _id: ids }, { isDeleted: true });
                response.id = ids
            }

            response.status = true;
            response.ids = ids;

            return response;
        } catch (err) {
            throw err;
        }
    }

    static async calculateOfferAmount(productIds = []) {
        let response = { data: [], status: false };
        try {
            const prms = productIds.map(productId => {
                return offerModel.findOne({
                    productIds: Types.ObjectId(productId),
                    startDate: { $lte: new Date() },
                    endDate: { $gte: new Date() },
                    status: true,
                    isDeleted: false
                }, {
                    productId: {
                        $first: {
                            $filter: {
                                input: "$productIds",
                                as: "v",
                                cond: { $eq: [productId, { $toString: "$$v" }] }
                            }
                        }
                    },
                    discountPercent: 1,
                    title: 1,
                    code: 1
                })
            });

            return Promise.all(prms).then(res => {
                response.data = res;
                response.status = true;
                return response;
            }).catch(err => {
                response.data = { message: err.message };
                response.status = false;
                return response;
            });

        } catch (err) {
            throw err;
        }
    }

}

module.exports = offerServices;
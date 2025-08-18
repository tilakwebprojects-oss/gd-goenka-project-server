const { Types } = require("mongoose");
const model = require("../models/popularSearch");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class Service {

    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await model.findById(_id) : new model();

            docData.searchGroup = data.searchGroup;
            docData.categoryIds = data.categoryIds;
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
                type: query.type ? Array.isArray(query.type) ? { $in: query.type } : query.type : '',
                $or: [
                    {
                        searchGroup: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ],
                isDeleted: false

            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryIds',
                        foreignField: '_id',
                        as: 'categories',
                        pipeline: [
                            { $match: { status: true, isDeleted: false } },
                            {
                                $project: {
                                    name: 1,
                                    slug: 1
                                }
                            }
                        ]
                    }
                },
            ];
            response = await paginationAggregate(model, $aggregate, $extra);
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
                _id: query._id ? Types.ObjectId(query._id) : '',
                type: query.type ? Array.isArray(query.type) ? { $in: query.type } : query.type : '',
                isDeleted: false
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryIds',
                        foreignField: '_id',
                        as: 'categories',
                        pipeline: [
                            { $match: { status: true, isDeleted: false } },
                            {
                                $project: {
                                    name: 1,
                                    slug: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $project: {
                        searchGroup: 1,
                        categories: 1,
                    }
                }
            ];
            response = await paginationAggregate(model, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await model.findOne({
                _id,
            })
            response.status = true;
            return response;
        } catch (error) {
            throw error
        }
    }

    static async delete(ids) {
        const response = { status: false, ids: [] };
        try {
            if (Array.isArray(ids)) {
                await model.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await model.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
                response.id = ids
            }
            response.status = true;
            response.id = ids

            return response;
        } catch (error) {
            throw error;
        }

    }
}

module.exports = Service
const { Types } = require("mongoose");
const sizeModel = require("../models/size");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class SizeServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await sizeModel.findOne({ _id });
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
                code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                $or: [
                    {
                        number: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        code: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        type: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ],
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { type: -1, number: 1 } },
                {
                    $project: {
                        type: 1,
                        number: 1,
                        code: 1,
                        cup: 1,
                        status: 1,
                        sizeCategoryId:1
                    }
                },
            ];
            response = await paginationAggregate(sizeModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async listSizesAndCups(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                type:"withCup",
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { type: -1, number: 1 } },
            ];

            if(!query?.code){
                $aggregate.push({
                    $project: {
                        type: 1,
                        number: 1,
                        code: 1,
                        status: 1
                    }
                });
            }
            if(query.code){
                $aggregate.push({
                    $project: {
                        type: 1,
                        number: 1,
                        code: 1,
                        cup:1,
                        status: 1
                    }
                })
            }
            response = await paginationAggregate(sizeModel, $aggregate, $extra);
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
            const docData = _id ? await sizeModel.findById(_id) : new sizeModel();
            docData.type = data.type;
            docData.number = data.number;
            docData.sizeCategoryId = data.sizeCategoryId;
            docData.code = data.code;
            docData.cup = data.cup;
            docData.status = data.status ?? docData.status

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
                await sizeModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await sizeModel.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
                response.id = ids
            }
            response.status = true;
            response.id = ids

            return response;
        } catch (error) {
            throw error;
        }

    }

    static async listFront(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                code: query.code ? query.code : "",
                status: true,
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { type: -1, number: 1 } },
                {
                    $group: {
                        _id: "$type",
                        sizes: {
                            $push: {
                                number: "$number",
                                code: "$code",
                                cup: {
                                    $cond: [
                                        { $first: "$cup.code" },
                                        "$cup",
                                        null
                                    ]
                                }
                            }
                        }
                    }
                }
            ];
            response = await paginationAggregate(sizeModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = SizeServices;
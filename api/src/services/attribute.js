const { Types } = require("mongoose");
const Attribute = require("../models/attribute");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class attributeServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await Attribute.findOne({ _id })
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
                _id: query._id ? Array.isArray(query._id) ? { $in: query._id.map(v => Types.ObjectId(v)) } : Types.ObjectId(query._id) : '',
                sizeCategoryIds: query.sizeCategoryId ? Array.isArray(query.sizeCategoryId) ? { $in: query.sizeCategoryId.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.sizeCategoryId) : '',
                $or: [
                    {
                        name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                    },
                    {
                        code: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                    }
                ],
                code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        name: 1,
                        code: 1,
                        description: 1,
                        sizeCategoryIds:1
                    }
                },
            ];
            response = await paginationAggregate(Attribute, $aggregate, $extra);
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
            const docData = _id ? await Attribute.findById(_id) : new Attribute();
            docData.name = data.name;
            docData.code = data.code;
            docData.sizeCategoryIds = data.sizeCategoryIds;
            docData.description = data.description;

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
                await Attribute.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await Attribute.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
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
                $or: query.key ? [
                    { name: { '$regex': new RegExp(query.key || ''), $options: 'i' } },
                    { code: { '$regex': new RegExp(query.key || ''), $options: 'i' } }
                ] : "",
                code: query.code ? query.code : "",
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        name: 1,
                        code: 1,
                        // description: 1,
                    }
                },
            ];
            response = await paginationAggregate(Attribute, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = attributeServices;
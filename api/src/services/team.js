const { Types } = require("mongoose");
const model = require("../models/team");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class teamService {
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false,
                showOnHomepage:query.showOnHomepage ? true : ''
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        image: 1,
                        name: 1,
                        shortDescription:1,
                        showOnHomepage:1,
                       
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
    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await model.findById(_id) : new model();
            docData.name = data.name;
            docData.image = data.image;
            docData.shortDescription = data.shortDescription;
            docData.showOnHomepage = data.showOnHomepage;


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

    static async listFront(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                isDeleted: false,
                showOnHomepage:query.showOnHomepage ? true : ''

            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project:{
                        image:1,
                        name:1,
                        shortDescription:1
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
}

module.exports = teamService;
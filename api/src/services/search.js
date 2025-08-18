const { Types } = require("mongoose");
const model = require("../models/product");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class SearchServices {
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false,
                status: true
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        name: 1,
                        type: 1,
                        slug:1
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

module.exports = SearchServices;
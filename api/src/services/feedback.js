const { Types } = require("mongoose");
const feedbackModel = require("../models/feedback");
const { clearSearch } = require("../utilities/Helper");
const { paginationAggregate } = require('../utilities/pagination');


class feedbackService {


    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                userId: query.userId ? Types.ObjectId(query.userId) : '',
                $or: [
                    {
                        name: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        phone: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        email: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    }
                ],
                isDeleted: false
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        name: 1,
                        email: 1,
                        phone: 1,
                        message: 1,
                        createdAt: 1
                    }
                },
            ];
            response = await paginationAggregate(feedbackModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async saveFront(data) {
        const _id = data._id;
        const response = { data: {}, status: false };

        try {
            const docData = _id ? await feedbackModel.findById(_id) : new feedbackModel();
            docData.name = data.name;
            docData.email = data.email;
            docData.phone = data.phone;
            docData.queryType = data.queryType;
            docData.message = data.message;
            docData.status = data.status ?? docData.status;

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
                await feedbackModel.updateMany({ _id: { $in: ids } }, { isDeleted: true });
            } else if (typeof ids === 'string') {
                await feedbackModel.updateOne({ _id: ids }, { isDeleted: true });
                response.id = ids
            }

            response.status = true;
            response.ids = ids;

            return response;
        } catch (err) {
            throw err;
        }
    }

}

module.exports = feedbackService;
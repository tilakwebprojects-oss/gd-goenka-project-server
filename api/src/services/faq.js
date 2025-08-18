const { Types } = require("mongoose");
const model = require("../models/faq");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class FaqService {

    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await model.findById(_id) : new model();

            docData.question = data.question;
            docData.answer = data.answer;
            docData.status = data.status ? data.status : false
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
                isDeleted: false,
                $or: [
                    {
                        question: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ],
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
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
                status: true,
                isDeleted: false,
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        question: 1,
                        answer: 1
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

    static async delete(ids) {
        const response = { status: false, ids: [] };
        try {
            if (Array.isArray(ids)) {
                await model.deleteMany({ $or: [{ _id: { $in: ids } }] })

            }
            else if (typeof ids === "string") {
                await model.deleteOne({ _id: ids });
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

module.exports = FaqService
const { Types } = require("mongoose");
const model = require("../models/banner");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class Service {
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        heading: 1,
                        subHeading: 1,
                        type: 1,
                        banners: 1,
                        videoUrl: 1,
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
            docData.heading = data.heading;
            docData.subHeading = data.subHeading;
            docData.banners = data.banners;
            docData.videoUrl = data.videoUrl;
            docData.type = data.type;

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
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        heading: 1,
                        subHeading: 1,
                        type: 1,
                        banners: 1,
                        videoUrl: 1,
                    }
                }
            ];

            response.data = (await paginationAggregate(model, $aggregate, $extra))?.data?.[0];

            if(response.data.type === "VIDEO"){
                delete response.data.banners;
            }else{
                delete response.data.videoUrl;
            }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = Service;
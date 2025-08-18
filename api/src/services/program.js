const { Types } = require("mongoose");
const programModel = require("../models/program");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class Service {
    // Blog service : 

    static async detailsAdmin(data) {
        const response = { data: {}, status: false };
        try {
            response.data = await programModel.findOne({ _id: Types.ObjectId(data._id), isDeleted: false });
            response.status = true;
            return response;
        } catch (error) {
            throw error;
        }
    }
    static async details(slug) {
        const response = { data: {}, status: false };
        try {
            // clearSearch(data);
            const aggregate = [
                { $match: { slug: slug } },
            ]
            response.data = (await programModel.aggregate([...aggregate]))?.[0];
            // response.data = await programModel.findOne({ slug: data.slug, isDeleted: false })
            //     .populate({ path: 'authorId', select: ['-createdAt', '-updatedAt', '-__v', '-status', '-isDeleted'] });
            response.status = true;
            return response;
        } catch (error) {
            throw error;
        }
    }

    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                title: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                status: query.status ? (query.status == "1" ? true : false) : "",
                isDeleted: false,
                slug: query.ignoreSlug ? { $ne: query.ignoreSlug } : '',
            };



            clearSearch(search);
            // clearSearch(searchCategory);

            const $aggregate = [
                { $match: search },
                { $sort: { index: 1 } },

                {
                    $project: {
                        title: 1,
                        status: 1,
                        thumbnailImgUrl: 1,
                        featureImgUrl: 1,
                        slug: 1,
                        description: 1,

                    }
                },
            ].filter(v => !v.hidden).map(v => { delete v.hidden; return v; });

            response = await paginationAggregate(programModel, $aggregate, $extra);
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
            const docData = _id ? await programModel.findById(_id) : new programModel();
            docData.title = data.title;
            docData.slug = data.slug;
            docData.thumbnailImgUrl = data.thumbnailImgUrl;
            docData.featureImgUrl = data.featureImgUrl;
            docData.description = data.description;
            docData.status = data.status;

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
                await programModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })
            }
            else if (typeof ids === "string") {
                await programModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = Service;
const { Types } = require("mongoose");
const servicesModel = require("../models/services");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class Service {
    // Blog service : 

    static async detailsAdmin(data) {
        const response = { data: {}, status: false };
        try {
            response.data = await servicesModel.findOne({ _id: Types.ObjectId(data._id), isDeleted: false });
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
                {
                    $lookup: {
                        from: "programs",
                        localField: "relatedProgramsId",
                        foreignField: "_id",
                        as: "programsDetails",
                        pipeline: [
                            {
                                $project: {
                                    title: 1,
                                    slug:1,
                                    thumbnailImgUrl:1
                                    
                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$authorDetails", preserveNullAndEmptyArrays: true } },

            ]
            response.data = (await servicesModel.aggregate([...aggregate]))?.[0];
            // response.data = await servicesModel.findOne({ slug: data.slug, isDeleted: false })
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
                        index: 1,
                        title: 1,
                        status: 1,
                        slug: 1,
                        description: 1,
                        thumbnailImgUrl:1,
                        relatedProgramsId:1,

                    }
                },
            ].filter(v => !v.hidden).map(v => { delete v.hidden; return v; });

            response = await paginationAggregate(servicesModel, $aggregate, $extra);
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
            const docData = _id ? await servicesModel.findById(_id) : new servicesModel();
            docData.index = data.index;
            docData.title = data.title;
            docData.slug = data.slug;
            docData.relatedProgramsId = data.relatedProgramsId;
            docData.description = data.description;
            docData.thumbnailImgUrl = data.thumbnailImgUrl;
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
                await servicesModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await servicesModel.updateOne({ _id: ids }, { isDeleted: true });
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
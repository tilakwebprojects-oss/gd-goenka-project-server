const { Types } = require("mongoose");
const courseModel = require("../models/course");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class courseService {
    // Author service : 
    static async details(slug) {
        const response = { data: {}, status: false };
        try {
            const aggregate = [
                {
                    $match: {
                        slug: slug,
                        isDeleted: false
                    }
                },


            ]
            response.data = (await courseModel.aggregate([...aggregate]))?.[0]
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
                // _id: query._id ? Types.ObjectId(query._id) : '',
                _id: query?._id ? Array.isArray(query._id) ? { $in: query._id.map(id => Types.ObjectId(id)) } : Types.ObjectId(query._id) : '',
                name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                isDeleted: false,
                categoryIds: query?.categoryIds
                    ? Array.isArray(query.categoryIds)
                        ? { $in: query.categoryIds.map(id => Types.ObjectId(id)) } // Multiple IDs
                        : Types.ObjectId(query.categoryIds) // Single ID
                    : '',
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },

                {
                    $project: {
                        featureImage: 1,
                        name: 1,
                        detailName: 1,
                        subHeading: 1,
                        courseCoverpoints: 1,
                        courseImgOne: 1,
                        courseImgTwo: 1,
                        videoId: 1,
                        scopesDescription: 1,
                        scopesPoints: 1,
                        coursehighlights: 1,
                        thumnailImage: 1,
                        categoryIds: 1,
                        courseDuration: 1,
                        courseEligibility: 1,
                        rating: 1,
                        academicsLogo: 1,
                        academicsLogoTwo: 1,
                        slug: 1,
                    }
                },
            ];
            response = await paginationAggregate(courseModel, $aggregate, $extra);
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
                name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                categoryIds: query?.categoryIds
                    ? Array.isArray(query.categoryIds)
                        ? { $in: query.categoryIds.map(id => Types.ObjectId(id)) } // Multiple IDs
                        : Types.ObjectId(query.categoryIds) // Single ID
                    : '',

                isDeleted: false,

            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },

                {
                    $project: {
                        thumnailImage: 1,
                        name: 1,
                        slug: 1,
                        courseDuration: 1,
                        courseEligibility: 1,
                        rating: 1,
                        academicsLogo: 1,
                        academicsLogoTwo:1,
                    }
                },
            ];
            response = await paginationAggregate(courseModel, $aggregate, $extra);
            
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
            const docData = _id ? await courseModel.findById(_id) : new courseModel();

            docData.featureImage = data.featureImage;
            docData.name = data.name;
            docData.detailName = data.detailName;
            docData.subHeading = data.subHeading;

            docData.courseImgOne = data.courseImgOne;
            docData.courseImgTwo = data.courseImgTwo;
            docData.videoId = data.videoId;

            docData.courseCoverpoints = data.courseCoverpoints;
            docData.scopesDescription = data.scopesDescription;
            docData.scopesPoints = data.scopesPoints;
            docData.coursehighlights = data.coursehighlights;
            docData.categoryIds = data.categoryIds;
            docData.thumnailImage = data.thumnailImage;

            docData.courseDuration = data.courseDuration;
            docData.courseEligibility = data.courseEligibility;
            docData.rating = data.rating;
            docData.academicsLogo = data.academicsLogo;
            docData.academicsLogoTwo = data.academicsLogoTwo;

            docData.slug = data.slug;

            docData.status = data.status || docData.status;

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
                await courseModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await courseModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = courseService;
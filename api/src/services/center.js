const { Types } = require("mongoose");
const model = require("../models/center");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")
const courseService = require('./course')

class Service {
    static async details(slug) {
        const response = { data: {}, status: false };
        try {
            // slug = Types.ObjectId(slug);
            // clearSearch(data);
            const aggregate = [
                { $match: { slug} },
                {
                    $lookup: {
                        from: "states",
                        localField: "stateId",
                        foreignField: "_id",
                        as: "stateDetails",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,

                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$stateDetails", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "cities",
                        localField: "cityId",
                        foreignField: "_id",
                        as: "cityDetails",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    slug: 1,

                                },
                            },
                        ]
                    },
                },

                { $unwind: { path: "$cityDetails", preserveNullAndEmptyArrays: true } },



            ]
            response.data = (await model.aggregate([...aggregate]))?.[0];

            // if (response.data && response.data.centerCourses && Array.isArray(response.data.centerCourses)) {
            //     const centerCourseIds = [];
            //     response.data.centerCourses.map(v => {
            //         v.courses.map(vv => {
            //             centerCourseIds.push(vv);
            //         })
            //     });
            //     const { data: coursesData } = await courseService.list({ id: centerCourseIds, isAll: 1 });
            //     response.data.centerCourses = response.data.centerCourses.map(v => {
            //         v.courseDetails = [];
            //         v.courses.map(vv => {
            //             const matched = coursesData.find(vvv => vvv._id.toString() == vv.toString());
            //             v.courseDetails.push({
            //                 _id: matched._id,
            //                 name: matched.name,
            //                 slug: matched.slug,
            //             })
            //         })
            //         return v
            //     })

            // }
            // response.data = await blogModel.findOne({ slug: data.slug, isDeleted: false })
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
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: 1 } },
                {
                    $project: {
                        banner: 1,
                        name: 1,
                        location: 1,
                        description: 1,
                        thumnailImage: 1,
                        
                        aboutDescription: 1,
                        address: 1,
                        latitude: 1,
                        longitude: 1,
                        nowOpen :1,
                        comingSoon:1,
                        openShortly:1,
                        stateId: 1,
                        cityId: 1,
                        slug:1,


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
            docData.banner = data.banner;
            docData.name = data.name;
            docData.location = data.location,
            docData.description = data.description;
            docData.thumnailImage = data.thumnailImage;
           
            docData.aboutDescription = data.aboutDescription;
            docData.address = data.address;
            docData.latitude = data.latitude;
            docData.nowOpen = data.nowOpen;
            docData.openShortly = data.openShortly;
            docData.comingSoon = data.comingSoon;
            docData.stateId = data.stateId;
            docData.cityId = data.cityId;
            docData.slug = data.slug;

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
        const $extra = { page: query.page, limit: query.limit, isAll: 1 };
        let response = { data: [], extra: { ...$extra }, status: false };


        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                stateId: query.stateId ? Types.ObjectId(query.stateId) : '',
                cityId: query.cityId ? Types.ObjectId(query.cityId) : '',
                // nowOpen: query.nowOpen !== undefined ? query.nowOpen === 'true' : '',
                // openShortly: query.openShortly !== undefined ? query.openShortly === 'true' : '',
                // comingSoon: query.comingSoon !== undefined ? query.comingSoon === 'true' : '',
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: 1 } },
                {
                    $lookup: {
                        from: "states",
                        localField: "stateId",
                        foreignField: "_id",
                        as: "stateDetail",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,

                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$stateDetail", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "cities",
                        localField: "cityId",
                        foreignField: "_id",
                        as: "cityDetail",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,

                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$cityDetail", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        name: 1,
                        // location: 1,
                        // description: 1,
                        thumnailImage: 1,
                        stateId: 1,
                        cityId: 1,
                        stateDetail: 1,
                        nowOpen :1,
                        openShortly:1,
                        comingSoon:1,
                        cityDetail: 1,
                        slug: 1,
                    }
                },
            ];
            response = await paginationAggregate(model, $aggregate, $extra);

            const nowOpenFilter = response.data.filter((v) => v.nowOpen === true)
            const openShortlyFilter = response.data.filter((v) => v.openShortly === true)
            const comingSoonFilter = response.data.filter((v) => v.comingSoon === true)

            response.data = {
                nowOpen: nowOpenFilter,
                openShortly: openShortlyFilter,
                comingSoon: comingSoonFilter,
            }

            console.log(response?.data)

            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async ListForm(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: 1 };
        let response = { data: [], extra: { ...$extra }, status: false };


        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                stateId: query.stateId ? Types.ObjectId(query.stateId) : '',
                cityId: query.cityId ? Types.ObjectId(query.cityId) : '',
                isDeleted: false,
              
            };

            if (query.nowOpen) {
                search.nowOpen = { $eq: true }; // this excludes both false and undefined/null
                }


            
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: 1 } },
                {
                    $lookup: {
                        from: "states",
                        localField: "stateId",
                        foreignField: "_id",
                        as: "stateDetail",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,

                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$stateDetail", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "cities",
                        localField: "cityId",
                        foreignField: "_id",
                        as: "cityDetail",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,

                                },
                            },
                        ]
                    },
                },
                { $unwind: { path: "$cityDetail", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        name: 1,
                        // location: 1,
                        // description: 1,
                        thumnailImage: 1,
                        stateId: 1,
                        cityId: 1,
                        stateDetail: 1,
                        nowOpen :1,
                        openShortly:1,
                        comingSoon:1,
                        cityDetail: 1,
                        slug: 1,
                    }
                },
            ];
            response = await paginationAggregate(model, $aggregate, $extra);
            
            console.log(response.data, "first")

            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = Service;
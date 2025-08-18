const { Types } = require("mongoose");
const aboutusModel = require("../models/developer");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class aboutService {
    // Author service : 
    static async details(slug) {
        const response = { data: {}, status: false };
        try {
            // _id = Types.ObjectId(_id);
            const aggregate = [
                {$match: {slug: slug}},
                {
                    $lookup: {
                        from: "properties",
                        localField: "propertyId",
                        foreignField: "_id",
                        as: "propertyDetails",
                        pipeline: [
                            {
                                $project: {
                                    title: 1,
                                    price:1,
                                    slug:1,
                                    thumbnailImage:1,
                                    loacation:1,
                                    area:1,
                                    size:1,
                                    featureProperty:1,
                                },
                            },
                        ]
                    },
                },
                // { $unwind: { path: "$propertyDetails", preserveNullAndEmptyArrays: true } },
                
                ]
            response.data = (await aboutusModel.aggregate([...aggregate]))?.[0];
            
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
                _id: query._id ? Types.ObjectId(query._id) : '',
                name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                isDeleted: false
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "properties",
                        localField: "propertyId",
                        foreignField: "_id",
                        as: "propertyDetails",
                        pipeline: [
                            {
                                $project: {
                                    title: 1,
                                    price:1,
                                    slug:1,
                                    thumbnailImage:1,
                                    loacation:1,
                                    area:1,
                                    size:1,
                                    featureProperty:1,
                                },
                            },
                        ]
                    },
                },
                  {
                    $lookup: {
                      from: "testimonials",
                      localField: "testimonialId",
                      foreignField: "_id",
                      as: "testimonialDetails",
                    },
                  },
                {
                    $project: {
                        featureImage: 1,
                        heading: 1,
                        slug:1,
                        image: 1,
                        description: 1,
                        experience:1,
                        project:1,
                        city:1,
                        testHeading: 1,
                        testDescription: 1,
                        testimonialId: 1,
                        testimonialDetails:1,
                        propertyId:1,
                        propertyHeading:1,
                        propertySubHeading:1,

                    }
                },
            ];
            response = await paginationAggregate(aboutusModel, $aggregate, $extra);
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
            const docData = _id ? await aboutusModel.findById(_id) : new aboutusModel();

            docData.featureImage = data.featureImage;
            docData.heading = data.heading;
            docData.slug = data.slug;
            docData.image = data.image;
            docData.description = data.description;
            docData.experience = data.experience;
            docData.project = data.project;
            docData.city = data.city;
            docData.testHeading = data.testHeading;
            docData.testDescription = data.testDescription;
            docData.testimonialId = data.testimonialId;
            docData.propertyId = data.propertyId;
            docData.propertyHeading = data.propertyHeading;
            docData.propertySubHeading = data.propertySubHeading;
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
                await aboutusModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await aboutusModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = aboutService;
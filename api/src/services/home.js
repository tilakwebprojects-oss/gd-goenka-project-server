const { Types } = require("mongoose");
const Modal = require("../models/home");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");
const { pipeline } = require("winston-daily-rotate-file");

class Service {
    // Author service :
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await Modal.findOne({
                _id: _id,
                isDeleted: false,
            });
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
                _id: query._id ? Types.ObjectId(query._id) : "",
                name: query.key
                    ? { $regex: new RegExp(query.key || ""), $options: "i" }
                    : "",
                isDeleted: false,
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "services",
                        localField: "servicesId",
                        foreignField: "_id",
                        as: "serviceDetails",
                        pipeline: [
                            {
                                $project: {
                                    title: 1,
                                    shortDescription: 1,
                                    slug: 1,
                                    thumbnailImgUrl: 1,
                                },
                            },
                        ]
                    },
                },
                {
                    $lookup: {
                        from: "industries",
                        localField: "industryId",
                        foreignField: "_id",
                        as: "industryDetails",
                    },
                },
                {
                    $lookup: {
                        from: "testimonials",
                        localField: "testimonialsId",
                        foreignField: "_id",
                        as: "testimonialDetails",
                    },
                },
                {
                    $lookup: {
                        from: "blogs",
                        localField: "blogsId",
                        foreignField: "_id",
                        as: "blogsDetails",
                    },
                },
                {
                    $project: {
                        atHeading: 1,
                        atDetail: 1,
                        feature: 1,
                        servicesId: 1,
                        video: 1,
                        stepOneHeading: 1,
                        stepOneDetail: 1,
                        stepTwoHeading: 1,
                        stepTwoDetail: 1,
                        stepThreeHeading: 1,
                        stepThreeDetail: 1,
                        chooseUs: 1,
                        records: 1,
                        industryId: 1,
                        testimonialsId: 1,
                        blogsId: 1,
                        serviceDetails: 1,
                        industryDetails: 1,
                        testimonialDetails: 1,
                        blogsDetails: 1
                    },
                },
            ];
            response = await paginationAggregate(Modal, $aggregate, $extra);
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
            const docData = _id
                ? await Modal.findById(_id)
                : new Modal();

            docData.atHeading = data.atHeading;
            docData.atDetail = data.atDetail;
            docData.feature = data.feature;
            docData.servicesId = data.servicesId;
            docData.video = data.video;
            docData.stepOneHeading = data.stepOneHeading;
            docData.stepOneDetail = data.stepOneDetail;
            docData.stepTwoHeading = data.stepTwoHeading;
            docData.stepTwoDetail = data.stepTwoDetail;
            docData.stepThreeHeading = data.stepThreeHeading;
            docData.stepThreeDetail = data.stepThreeDetail;
            docData.chooseUs = data.chooseUs;
            docData.records = data.records;
            docData.industryId = data.industryId;
            docData.testimonialsId = data.testimonialsId;
            docData.blogsId = data.blogsId;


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
                await Modal.updateMany(
                    { $or: [{ _id: { $in: ids } }] },
                    { isDeleted: true }
                );
            } else if (typeof ids === "string") {
                await Modal.updateOne({ _id: ids }, { isDeleted: true });
                response.id = ids;
            }
            response.status = true;
            response.id = ids;

            return response;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = Service;

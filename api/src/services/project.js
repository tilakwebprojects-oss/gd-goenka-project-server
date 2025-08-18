const { Types } = require("mongoose");
const model = require("../models/project");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch ,isValidObjectId} = require("../utilities/Helper")

class productService {

    static async details(key) {
        const search = isValidObjectId(key) ? { _id: Types.ObjectId(key), isDeleted: false, status: true } : { slug: key, isDeleted: false, status: true };
        const response = { data: {}, status: false };
        try {
            const Data = await model.findOne(search).select({ isDeleted: 0, status: 0 })

            response.message = "not found";;

            response.data = Data;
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
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {

                        slug: 1,
                        name: 1,
                        typeId: 1,
                        cityId: 1,
                        stateId: 1,
                        rooms:1,
                        baths:1,
                        built:1,
                        bed:1,
                        size:1,
                        garage:1,
                        description:1,
                        garden:1,
                        swimmingPool:1,
                        parking:1,
                        lakeView:1,
                        garageAmenities:1,
                        petFriendly:1,
                        brandIds:1
                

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
            docData.name = data.name;
            docData.typeId = data.typeId;
            docData.cityId = data.cityId;
            docData.stateId = data.stateId;
            docData.brandIds = data.brandIds;
            docData.rooms = data.rooms;
            docData.baths = data.baths;
            docData.built = data.built;
            docData.bed = data.bed;
            docData.size = data.size;
            docData.garage = data.garage;
            docData.description = data.description;
            docData.garden = data.garden;
            docData.swimmingPool = data.swimmingPool;
            docData.parking = data.parking;
            docData.lakeView = data.lakeView;
            docData.garageAmenities = data.garageAmenities;
            docData.petFriendly = data.petFriendly;

            docData.stateId = data.stateId;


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
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
    
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                stateId: query?.stateId ? Types.ObjectId(query?.stateId) : '',
                cityId: query?.cityId ? Types.ObjectId(query?.cityId) : '',
                typeId: query?.typeId ? Types.ObjectId(query?.typeId) : '',


                isDeleted: false,
            };
            // Add filters for state, city, and type if provided
    
            clearSearch(search);
    
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "states",
                        localField: "stateId",
                        foreignField: "_id",
                        as: "stateName",
                        pipeline: [
                            {
                                $project: {
                                    name:1,
                                },
                            },
                        ],
                    },
                },
                { $unwind: { path: "$stateName", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "cities",
                        localField: "cityId",
                        foreignField: "_id",
                        as: "cityName",
                        pipeline: [
                            {
                                $project: {
                                    name:1,
                                },
                            },
                        ],
                    },
                },
                { $unwind: { path: "$cityName", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "types",
                        localField: "typeId",
                        foreignField: "_id",
                        as: "typeName",
                        pipeline: [
                            {
                                $project: {
                                    name:1,
                                },
                            },
                        ],
                    },
                },
                { $unwind: { path: "$typeName", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        name: 1,
                        slug:1,
                        stateName:1,
                        cityName:1,
                        typeName:1,
                        rooms:1,
                        baths:1,
                        built:1,
                        bed:1,
                        size:1,
                        garage:1,
                        description:1,
                        garden:1,
                        swimmingPool:1,
                        parking:1,
                        lakeView:1,
                        garageAmenities:1,
                        petFriendly:1,
                        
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

module.exports = productService;
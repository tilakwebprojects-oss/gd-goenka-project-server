const { Types } = require("mongoose");
const banner = require("../models/banner");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class bannerServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await banner.findOne({
                _id,
            })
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
                position: query.position ? query.position : '',
                isDeleted: false,
                status: true
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'productIds',
                        foreignField: '_id',
                        as: 'productDetails',
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                }
                            }
                        ]
                    }
                },
                {
                    $unwind: "$productDetails" 
                },
                // {
                //     $lookup: {
                //         from: 'categories',
                //         localField: 'categoryIds',
                //         foreignField: '_id',
                //         as: 'categoryDetails',
                //         pipeline: [
                //             {
                //                 $project: {
                //                     name: 1,
                //                 }
                //             }
                //         ]
                //     }
                // },
                // {
                //     $unwind: "$categoryDetails" 
                // },
                {
                    $group: {
                        _id: "$_id",
                        productIds: { $first: "$productIds" }, 
                        categoryIds: { $first: "$categoryIds" }, 
                        rowNo: { $first: "$rowNo" },
                        picture: { $first: "$picture" },
                        status: { $first: "$status" },
                        productDetails: { $addToSet: "$productDetails" },
                        // categoryDetails: { $addToSet: "$categoryDetails" } 
                    }
                },
                {
                    $project: {
                        _id: 1,
                        productIds: 1,
                        categoryIds: 1,
                        rowNo: 1,
                        picture: 1,
                        status: 1,
                        productDetails: 1,
                        // categoryDetails:1
                    }
                }
            ];
            
            response = await paginationAggregate(banner, $aggregate, $extra);
            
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
                _id: query._id ? Array.isArray(query._id) ?{$in: query._id?.map(v => Types.ObjectId(v))} : Types.ObjectId(query._id) : '',
                isDeleted: false
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        productIds: 1,
                        categoryIds: 1,
                        picture: 1,
                        rowNo: 1
                    }
                },
            ];
            response = await paginationAggregate(banner, $aggregate, $extra);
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
            const docData = _id ? await banner.findById(_id) : new banner();
            docData.productIds = data.productIds;
            docData.categoryIds = data.categoryIds;
            docData.rowNo = data.rowNo;
            docData.picture= data.picture;
            docData.status = data.status ?? docData.status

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
                await banner.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await banner.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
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

module.exports = bannerServices;
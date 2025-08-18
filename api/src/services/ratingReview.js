const { Types } = require("mongoose");
const ratingReviewModel = require("../models/ratingReview");
const productModel = require("../models/product");
const { clearSearch } = require("../utilities/Helper");
const { paginationAggregate } = require('../utilities/pagination');


class ratingReviewService {

    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                productId: query.productId ? Types.ObjectId(query.productId) : '',
                userId: query.userId ? Types.ObjectId(query.userId) : '',
                isDeleted: false
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "users",
                        localField: "userId",
                        foreignField: "_id",
                        as: "userDetails",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    avatar: 1,
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: "$userDetails" } },
                {
                    $project: {
                        productId: 1,
                        rating: 1,
                        message: 1,
                        userId: 1,
                        createdAt: 1,
                        userName: "$userDetails.name",
                        userAvatar: "$userDetails.avatar",
                    }
                }
            ];
            response = await paginationAggregate(ratingReviewModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async listMyReview(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                productId: query.productId ? Types.ObjectId(query.productId) : '',
                userId: query.userId ? Types.ObjectId(query.userId) : '',
                isDeleted: false
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "products",
                        localField: "productId",
                        foreignField: "_id",
                        as: "productDetails",
                        pipeline: [
                            {
                                $lookup: {
                                    from: "product_colors",
                                    localField: "_id",
                                    foreignField: "productId",
                                    as: "productColorDetails",
                                    pipeline: [
                                        { $match: { isDefault: true } },
                                        {
                                            $project: {
                                                thumbnailPicture: 1,
                                            }
                                        }
                                    ]
                                }
                            },
                            { $unwind: { path: "$productColorDetails" } },

                            {
                                $project: {
                                    name: 1,
                                    thumbImage: "$productColorDetails.thumbnailPicture",
                                    slug: 1
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: "$productDetails" } },
                {
                    $project: {
                        productId: 1,
                        rating: 1,
                        message: 1,
                        userId: 1,
                        createdAt: 1,
                        productName: "$productDetails.name",
                        productSlug: "$productDetails.slug",
                        productPicture: "$productDetails.thumbImage"
                    }
                }
            ];
            response = await paginationAggregate(ratingReviewModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async listUserReview(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                productId: query.productId ? Types.ObjectId(query.productId) : '',
                userId: query.userId ? Types.ObjectId(query.userId) : '',
                isDeleted: false
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "products",
                        localField: "productId",
                        foreignField: "_id",
                        as: "productDetails",
                        pipeline: [
                            {
                                $lookup: {
                                    from: "product_colors",
                                    localField: "_id",
                                    foreignField: "productId",
                                    as: "productColorDetails",
                                    pipeline: [
                                        { $match: { isDefault: true } },
                                        {
                                            $project: {
                                                thumbnailPicture: 1,
                                            }
                                        }
                                    ]
                                }
                            },
                            { $unwind: { path: "$productColorDetails" } },

                            {
                                $project: {
                                    name: 1,
                                    thumbImage: "$productColorDetails.thumbnailPicture",
                                    slug: 1
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: "$productDetails" } },
                {
                    $project: {
                        productId: 1,
                        rating: 1,
                        message: 1,
                        userId: 1,
                        createdAt: 1,
                        productName: "$productDetails.name",
                        productSlug: "$productDetails.slug",
                        productPicture: "$productDetails.thumbImage"
                    }
                }
            ];
            response = await paginationAggregate(ratingReviewModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async save(data) {
        const response = { data: {}, status: false };

        try {
            const docData = await ratingReviewModel.findOne({ productId: Types.ObjectId(data.productId), userId: Types.ObjectId(data.userId) }) || new ratingReviewModel();
            docData.productId = data.productId;
            docData.userId = data.userId;
            docData.rating = data.rating ? data.rating : docData.rating;
            docData.message = data.message ? data.message : docData.message;

            await docData.save();

            response.data = docData;
            response.status = true;

            await this.updateProductRating({ productId: data.productId });

            return response;

        } catch (err) {
            throw err;
        }
    }

    static async calculateProductRating({ productId }) {
        let response = {
            data: {
                averageList: [
                    { rating: 1, count: 0, percentage: 0 },
                    { rating: 2, count: 0, percentage: 0 },
                    { rating: 3, count: 0, percentage: 0 },
                    { rating: 4, count: 0, percentage: 0 },
                    { rating: 5, count: 0, percentage: 0 }
                ],
                wholeList: []
            },
            status: true
        };
        try {
            const search = {
                productId: productId ? Types.ObjectId(productId) : '',
                isDeleted: false
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $group: {
                        _id: "$rating",
                        count: { $sum: 1 }
                    }
                }
            ];
            const ratings = productId ? await ratingReviewModel.aggregate($aggregate) : [];

            response.data.averageList.map(item => {
                let count = item.count;
                ratings.forEach(v => {
                    if ((item.rating - 1) < v._id && item.rating >= v._id) {
                        count += v.count;
                    }
                });
                item.count = count;
            });

            const allCount = response.data.averageList.reduce((total, c) => c.count + total, 0);
            response.data.averageList.map(v => {
                v.percentage = Math.round((v.count / allCount) * 100) || 0;
            });

            response.data.wholeList = ratings;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async updateProductRating({ productId }) {
        let response = { data: [], status: false };
        try {
            const { data: ratingDetails } = await this.calculateProductRating({ productId: productId });
            const ratingProduct = { count: 0, avg: 0, ratingSum: 0 };

            ratingDetails.wholeList.map(v => {
                ratingProduct.ratingSum += v._id * v.count;
                ratingProduct.count += v.count;
            });

            ratingProduct.avg = (ratingProduct.ratingSum / ratingProduct.count).toFixed(1);
            const data = await productModel.findByIdAndUpdate(productId, { "rating.avg": ratingProduct.avg, "rating.count": ratingProduct.count });

            response.data = data;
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
                await ratingReviewModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await ratingReviewModel.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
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

module.exports = ratingReviewService;
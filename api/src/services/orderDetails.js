const { Types } = require("mongoose");
const moment = require("moment");
const orderDetail = require("../models/orderDetail");
const orderModel = require("../models/order");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")
const cartService = require('./cart');
const ProductService = require("./product");
const variantModel = require("../models/productColor");

class orderDetailServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            const orderDetails = await orderModel.findById(_id);
            response.data = {
                _id: orderDetails._id,
                orderId: orderDetails.orderId,
                status: orderDetails.status,
                deliveryDate: orderDetails.deliveryDate,
                orderDetails: 1,
                priceDetails: orderDetails.priceDetails,
                addressDetails: JSON.parse(orderDetails.addressDetails),
                createdAt: orderDetails.createdAt
            }
            let orderItems = await orderDetail.find({ orderId: Types.ObjectId(_id) }, { quantity: 1, price: 1, productDetails: 1 }).lean();

            orderItems = orderItems.map(v => ({ ...JSON.parse(v.productDetails), ...v, productDetails: null }));

            orderItems = orderItems.map(v => ({
                ...v,
                returnAvailable: v.productReturnDays ? moment().add(v.productReturnDays, "days") > moment() : false
            }));

            response.data.orderItems = orderItems;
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
                orderId: query.orderId ? query.orderId : '',
                _id: query._id ? Types.ObjectId(query._id) : '',
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: 'product_variants',
                        localField: 'productVariantId',
                        foreignField: '_id',
                        as: 'productVariantDetails',
                        pipeline: [

                            {
                                $project: {
                                    name: 1,
                                    price: 1,
                                    heartShapeCost: 1,
                                    productId: 1,
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: '$productVariantDetails', preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'productVariantDetails.productId',
                        foreignField: '_id',
                        as: 'productDetails',
                        pipeline: [

                            {
                                $project: {
                                    name: 1,
                                    price: 1,
                                    thumbImg: "$thumbImg.url",
                                    heartShapeCost: 1
                                }
                            }
                        ]
                    }
                },
                { $unwind: { path: '$productDetails', preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        orderId: 1,
                        productVariantId: 1,
                        quantity: 1,
                        price: 1,
                        discount: 1,
                        heartShapeCost: 1,
                        productVariantDetails: 1,
                        productDetails: 1

                    }
                },
            ];
            response = await paginationAggregate(orderDetail, $aggregate, $extra);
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
            const docData = _id ? await orderDetail.findById(_id) : new orderDetail();

            docData.orderId = data.orderId;
            docData.productVariantId = data.productVariantId;
            docData.price = data.price
            docData.quantity = data.quantity
            docData.heartShapeCost = data.heartShapeCost

            if (data.status != null) {
                docData.status = data.status
            }
            await docData.save();

            response.data = docData;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async createOrderDetailsBulk(data) {
        const response = { data: [], status: false };
        try {
            const cartData = (await cartService.cartListForFront({ userId: data.userId, isAll: 1 }))?.data;
            let orderItems = [];
            for (const v of cartData) {
                orderItems.push({
                    userId: data.userId,
                    orderId: data.orderId,
                    productColorId: v.productColorId,
                    productId: v.productId,
                    productColorSizeId: v.productColorSizeId,
                    quantity: v.quantity,
                    price: data?.productPrice,
                    productDetails: JSON.stringify(v)
                })
            }


            await orderDetail.insertMany(orderItems);
            response.data = orderItems;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async createReturnOrderDetailsBulk(data) {
        const response = { data: [], status: false };
        try {
            const finalData = data.orderDetailProductIds.map(async (v) => {
                const orderDetailProduct = await orderDetail.findOne({ _id: Types.ObjectId(v) });
                return {
                    orderId: data.orderId,
                    ...orderDetailProduct
                }
            });

            await orderDetail.insertMany(finalData);
            response.data = orderItems;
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
                await orderDetail.deleteMany({ $or: [{ _id: { $in: ids } }] })
            }
            else if (typeof ids === "string") {
                await orderDetail.deleteOne({ _id: ids });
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

module.exports = orderDetailServices


const { Types } = require("mongoose");
const pincodeModel = require("../models/pincode");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class pincodeServices {

    static async save(data) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await pincodeModel.findById(_id) : new pincodeModel();

            docData.code = data.code;
            docData.daysToDeliver = data.daysToDeliver;
            docData.status = data.status ? data.status : false
            await docData.save();

            response.data = docData;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                code: { '$regex': new RegExp(query.key || ''), $options: 'i' },
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                // { $sort: { _id: -1 } },
                {
                    $project: {
                        code: 1,
                        daysToDeliver: 1,
                        status: 1,
                    }
                },
            ];
            response = await paginationAggregate(pincodeModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async getEstimatedDeliveryTime(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                code: query.code ? query.code : '',
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        _id: 0,
                        estimatedDeliveryTime: {
                            $cond: {
                                if: {
                                    $and: [
                                        { $gt: [{ $strLenCP: "$daysToDeliver" }, 0] }, // Check if daysToDeliver is not an empty string
                                        { $regexMatch: { input: "$daysToDeliver", regex: /^[0-9]+$/ } } // Check if daysToDeliver contains only digits
                                    ]
                                },
                                then: {
                                    $add: [new Date(), { $multiply: [{ $toInt: "$daysToDeliver" }, 86400000] }] // Convert and add daysToDeliver to current date (in milliseconds)
                                },
                                else: null // Return null if daysToDeliver is not a valid numeric string
                            }
                        }
                    }
                }
            ];
            if(query.code) response.data = (await paginationAggregate(pincodeModel, $aggregate, $extra))?.data[0];
            response.data = response.data?.estimatedDeliveryTime ? response.data : {estimatedDeliveryTime: null}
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
                await pincodeModel.deleteMany({ $or: [{ _id: { $in: ids } }] })

            }
            else if (typeof ids === "string") {
                await pincodeModel.deleteOne({ _id: ids });
                response.id = ids
            }
            response.status = true;
            response.id = ids

            return response;
        } catch (error) {
            throw error;
        }

    }
    static async checkPinCode(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        let currentDate = new Date()
        try {
            const pinCodeData = await pincodeModel.findOne({ code: query.code })
            response.data = {
                pinCodeAvailable: pinCodeData?._id ? true : false,
                estimatedDelivery: new Date(currentDate?.setDate(currentDate.getDate() + Number(pinCodeData?.daysToDeliver)))
            }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

}

module.exports = pincodeServices
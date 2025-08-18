const { Types } = require("mongoose");
const userLoginModel = require("../models/userLogin");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper");
const OTPHandler = require("./msg91");

class userLoginServices {

    static async details(_id) {
        let response = { data: {}, status: false };
        try {
            response.data = await userLoginModel.findById(_id);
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
                dealerId: query.dealerId ? Types.ObjectId(query.dealerId) : '',
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        dealerId: 1,
                        phone: 1,
                        ip: 1,
                    }
                },
            ];

            response = await paginationAggregate(userLoginModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async save(data) {

        const response = { data: {}, status: false };
        try {
            const docData = await userLoginModel.findOne({ userId: data.userId }) || new userLoginModel();

            docData.userId = data.userId;
            docData.ip = data.ip;
            docData.otp = data.otp;

            await docData.save();

            // SEND OTP:
            const isOtpSend = await OTPHandler.sendOTP(data.otp.value, data.phone)

            if (isOtpSend) {
                response.data = docData;
                response.status = true;
            }
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async saveByKeys(data = {}) {
        const _id = data._id;
        const response = { data: {}, status: false };
        try {
            const docData = _id ? await userLoginModel.findById(_id) : new userLoginModel();

            Object.keys(data).map(v => {
                docData[v] = data[v];
            });

            await docData.save();

            response.data = docData;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }


}

module.exports = userLoginServices;
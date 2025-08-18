const { Types } = require('mongoose');
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");
const { clearSearch } = require("../utilities/Helper");
const { paginationAggregate } = require('../utilities/pagination');
const config = require("../config");


class UserService {
    static async checkAccountStatus(data) {
        try {
            const response = { data: { user: {}, accountStatus: '' }, status: false };

            const search = { email: data.email ? data.email : '', phone: data.phone ? data.phone : '', isDeleted: false };
            clearSearch(search);
            let docData = await userModel.findOne(search);
            if (!docData?._id) {
                response.data.accountStatus = 'not-exist';
            } else if (!docData.status) {
                response.data.accountStatus = 'blocked';
            } else if (docData.status) {
                response.data.accountStatus = 'active';
            }

            response.data.user = docData;
            response.status = true;

            return response;
        } catch (e) {
            throw e;
        }
    }

    static async sendOtp(data) {
        try {
            const response = { data: {}, status: false };

            if (data.phone) {
                let docData = await userModel.findOne({ phone: data.phone, isDeleted: false });
                if (docData?._id) {
                    // docData = new userModel();
                    // docData.phone = data.phone;
                    // await docData.save();
                    response.data = docData;
                }
                response.status = true;
            } else if (data.email) {
                let docData = await userModel.findOne({ email: data.email, isDeleted: false });
                if (docData?._id) {
                    // docData = new userModel();
                    // docData.email = data.email;
                    // await docData.save();
                    response.data = docData
                }
                response.status = true;
            }


            return response;
        } catch (e) {
            throw e;
        }
    }

    static async thirdPartyLogin(data) {
        try {
            const response = { data: {}, status: false };

            const docData = await userModel.findOne({ email: data.email, isDeleted: false }) || new userModel();

            if(docData?.status === false){
                throw new Error("Account is blocked");
            }
            docData.email = data.email;
            docData.name = data.name;
            docData.avatar = data.avatar;
            docData.type = "regular";
            docData.signupThrough = data.signupThrough;

            await docData.save();

            response.status = true;

            response.data = {
                userInfo: docData,
                accessToken: this.genJwtToken(docData).data
            };

            return response;
        } catch (e) {
            throw e;
        }
    }

    static async changePhoneNumber(data) {
        try {
            const response = { data: {}, status: false };

            const docData = await userModel.findOneAndUpdate({ _id: data._id }, { phone: data.phone });
            response.data = docData;
            response.status = true;


            return response;
        } catch (e) {
            throw e;
        }
    }

    static genJwtToken(data) {
        try {
            const response = { data: "", status: false };

            response.data = jwt.sign(
                {
                    sub: data._id.toString(),
                    exp: Math.floor(Date.now() / 1000) + ((config.jwt.expDuration) * 60)
                },
                config.jwt.secretKey);

            response.status = true;

            return response;
        } catch (e) {
            throw new Error("Error while generating token" + e.message);
        }
    }
    static async register(data) {
        try {

            const response = { data: {}, status: false };

            const docData = await userModel.findOne({ $or: [{ email: data.email }, { phone: data.phone }], isDeleted: false }) || new userModel();

            docData.name = data.name
            docData.email = data.email
            docData.phone = data.phone

            await docData.save();

            response.status = true;

            return response;

        } catch (e) {
            throw e;
        }
    }
    static calculateProfileCompletion(user) {
        // Define the weight for each essential field
        const fieldWeights = {
            name: 20,
            email: 20,
            phone: 20,
            dob: 20,
            avatar: 20,
        };

        let totalWeight = 0;
        let filledWeight = 0;

        // Calculate total and filled weights
        for (const field in fieldWeights) {
            totalWeight += fieldWeights[field];
            if (user[field]) {
                filledWeight += fieldWeights[field];
            }
        }

        // Calculate the profile completion percentage
        const profileCompletionPercentage = (filledWeight / totalWeight) * 100;

        return profileCompletionPercentage;
    };
    static async userData(_id) {
        try {
            const response = { data: {}, status: false };

            response.data = (await userModel.aggregate(
                [
                    { $match: { _id: _id ? Types.ObjectId(_id) : '', } },
                    {
                        $project: {
                            name: 1,
                            email: 1,
                            phone: 1,
                            type: 1,
                            avatar: 1,
                            pinCode: 1,
                            dob: 1,
                            status: 1,
                        }
                    },
                ]
            ))?.[0];
            response.data.profileCompletePercent = this.calculateProfileCompletion(response.data);
            response.status = true;

            return response;
        } catch (e) {
            throw e;
        }
    }

    static async newGuestUser(_id) {
        try {
            const response = { data: {}, status: false };

            const guestDoc = await userModel.create({ name: "Guest User", type: "guest" });
            await guestDoc.save();

            response.data = {
                userInfo: guestDoc,
                accessToken: jwt.sign({ sub: guestDoc._id?.toString(), exp: Math.floor(Date.now() / 1000) + ((config.jwt.expDuration) * 60) }, config.jwt.secretKey)
            };
            response.status = true;

            return response;
        } catch (e) {
            throw e;
        }
    }

    static async userUpdate(data) {
        try {
            const response = { data: {}, status: false };

            const docData = await userModel.findById(data._id);

            docData.name = data.name ?? docData.name;
            docData.phone = data.phone ?? docData.phone;
            docData.email = data.email ?? docData.email;
            docData.avatar = data.avatar ?? docData.avatar;
            docData.gender = data.gender ?? docData.gender;
            docData.dob = data.dob ?? docData.dob;
            await docData.save();

            response.data = docData;
            response.status = true;

            return response;
        } catch (error) {
            throw error;
        }
    }

    static async detailsUser(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await userModel.findOne(_id);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async listUser(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Array.isArray(query._id) ? query._id?.map(v => Types.ObjectId(v)) : Types.ObjectId(query._id) : '',
                $or: [
                    {
                        name: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        email: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        phone: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ],
                type: { $ne: "guest" },
                email: query.email ? query.email : '',
                phone: query.phone ? query.phone : '',
                isDeleted: false
            };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {

                        name: 1,
                        email: 1,
                        pinCode: 1,
                        phone: 1,
                        avatar: 1,
                        dob: 1,
                        dowa: 1,
                        status: 1,
                    }
                },
            ];
            response = await paginationAggregate(userModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async saveUser(data) {
        const _id = data._id;
        const response = { data: {}, status: false };

        try {
            const docData = _id ? await userModel.findById(_id) : new userModel();
            docData.phone = data.phone;
            docData.name = data.name;
            docData.email = data.email;
            docData.pinCode = data.pinCode;
            docData.avatar = data.avatar;
            docData.dob = data.dob;
            docData.dowa = data.dowa;
            docData.status = data.status;

            await docData.save();

            response.data = docData;
            response.status = true;

            return response;

        } catch (err) {
            throw err;
        }
    }

    static async deleteUser(ids) {
        const response = { status: false, ids: [] };
        try {
            if (Array.isArray(ids)) {
                await userModel.updateMany({ _id: { $in: ids } }, { isDeleted: true });
            } else if (typeof ids === 'string') {
                await userModel.updateOne({ _id: ids }, { isDeleted: true });
                response.id = ids
            }

            response.status = true;
            response.ids = ids;

            return response;
        } catch (err) {
            throw err;
        }
    }

    static async deletePermanent(_id) {
        let response = { data: {}, status: false };
        try {
            response.data = await userModel.deleteOne({ _id });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

}

module.exports = UserService;
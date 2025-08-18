const { Types } = require("mongoose");
const MeetingModal = require("../models/scheduleMetting");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class MeetingService {
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : "",
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { createdAt: 1 } },
                {
                    $project: {
                        name: 1,
                        email: 1,
                        phone:1,
                        profession:1,
                        location:1,
                    }
                }
            ];
            response = await paginationAggregate(MeetingModal, $aggregate, $extra);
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
            const docData = _id ? await MeetingModal.findById(_id) : new MeetingModal();
            docData.name = data.name;
            docData.phone = data.phone;
            docData.email = data.email;
            docData.profession = data.profession;
            docData.location = data.location;
            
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
             await MeetingModal.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true });

            }
            else if (typeof ids === "string") {
           await MeetingModal.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });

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

module.exports = MeetingService;
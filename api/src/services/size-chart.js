const { Types } = require("mongoose");
const model = require("../models/sizeChart");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class SizeServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await model.findOne({ _id });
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
                sizeCategoryId: query.sizeCategoryId ? Array.isArray(query.sizeCategoryId) ? { $in: query.sizeCategoryId } : Types.ObjectId(query.sizeCategoryId) : "",
                isDeleted: false,
            };
            clearSearch(search);
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "size-categories",
                        localField: "sizeCategoryId",
                        foreignField: "_id",
                        as: "sizeCatDetail"
                    },
                },
                { $unwind: "$sizeCatDetail" },
                {
                    $project: {
                        rowData:1,
                        sizeCategoryId:1,
                        sizeCatName: "$sizeCatDetail.name",
                        status: 1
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
            docData.sizeCategoryId = data.sizeCategoryId;
            docData.rowData = data.rowData;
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
                sizeCategoryId: query.sizeCategoryId ? Array.isArray(query.sizeCategoryId) ? { $in: query.sizeCategoryId } : Types.ObjectId(query.sizeCategoryId) : "",
                status: true,
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $project: {
                        isDeleted: 0,
                        createdAt: 0,
                        updatedAt: 0,
                        __v: 0,
                        status: 0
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

module.exports = SizeServices;
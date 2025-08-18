const { Types } = require("mongoose");
const varianColorModel = require("../models/productColor");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper");

class productColorService {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await varianColorModel.findOne({
                _id: _id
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
                productId: query.productId ? Types.ObjectId(query.productId) : '',
                $or: [
                    { code: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : "" },
                ],
                status: query.status || query.forFront ? Boolean(query.status || query.forFront) : '',
                isDeleted: false
            };

            clearSearch(search);

            let $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },

                {
                    $project: {
                        productId: 1,
                        color: 1,
                        code: 1,
                        colorIds: 1,
                        mrp: 1,
                        price: 1,
                        pictures: 1,
                        thumbnailPicture: 1,
                        shadePicture: 1,
                        isDefault: 1,
                        status: 1,
                        colorUniqueCode: 1,
                        packUniqueCode: 1,
                        variantType: 1,
                        packCode: 1,
                        packLabel:1
                    }
                },
            ];

            response = await paginationAggregate(varianColorModel, $aggregate, $extra);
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
            const docData = _id ? await varianColorModel.findById(_id) : new varianColorModel();
            docData.variantType = data.variantType;
            docData.productId = data.productId;
            docData.price = data.price;
            docData.mrp = data.mrp;
            docData.pictures = data.pictures;
            docData.thumbnailPicture = data.thumbnailPicture;
            docData.status = data.status ?? docData.status;

            if (data.variantType === "pack-size") {
                docData.packUniqueCode = data.packUniqueCode;
                docData.packLabel = data.packLabel;
                
            }else if(data.variantType === "color"){
                docData.colorUniqueCode = data.colorUniqueCode;
                docData.shadePicture = data.shadePicture;
                docData.colorIds = data.colorIds;
                docData.code = data.code;
                docData.color = data.color;
                
            }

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
                await varianColorModel.updateMany({ $or: [{ _id: { $in: ids } }, { parentId: { $in: ids } }] }, { isDeleted: true })
            } else if (typeof ids === "string") {
                await varianColorModel.updateMany({ $or: [{ _id: ids }, { parentId: ids }] }, { isDeleted: true });
                response.id = ids
            }
            response.status = true;
            response.id = ids;

            return response;
        } catch (error) {
            throw error;
        }
    }

    static async makeDefault(_id) {
        const response = { data: {}, status: false };
        try {

            const colorData = await varianColorModel.findById(_id);

            await varianColorModel.updateMany(
                { productId: colorData.productId, isDeleted: false },
                { isDefault: false }
            );
            await varianColorModel.findByIdAndUpdate(
                _id,
                { isDefault: true }
            );

            response.data = { _id };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}

module.exports = productColorService;
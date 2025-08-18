const { Types } = require("mongoose");
const model = require("../models/type");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")

class typeService {
    static async list(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                parentId: query.parentId ? Types.ObjectId(query.parentId) : '',
                // code: query.code ? Array.isArray(query.code) ? { $in: query.code } : query.code : "",
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false,
            };
            clearSearch(search);
            if (!search.parentId) {
                search.$or = [{ parentId: { $exists: false } }, { parentId: null }];
            }
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        slug: 1,
                        name: 1,
                        img: 1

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
    static async listParents(query = {}) {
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
            search.$or = [{ parentId: { $exists: false } }, { parentId: null }];
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        subTypes: 1,
                        slug: 1,
                        name: 1,
                        img:1

                    }
                },
            ];

            if (query.showChild) {
                $aggregate.push({
                    $lookup: {
                        from: "types",
                        localField: "_id",
                        foreignField: "parentId",
                        as: "subTypes",
                        pipeline: [
                            {
                                $project: {
                                    slug: 1,
                                    name: 1,
                                    img: 1
                                }
                            },
                        ]
                    }
                },)
            }
            response = await paginationAggregate(model, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async listChildrens(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                parentId: query.parentId ? Types.ObjectId(query.parentId) : '',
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
                        img: 1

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
            docData.parentId = data.parentId;
            docData.name = data.name;
            docData.slug = data.slug;
            docData.img = data.img;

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
                await model.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true });
                await model.updateMany({ $or: [{ parentId: { $in: ids } }] }, { isDeleted: true });

            }
            else if (typeof ids === "string") {
                await model.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
                await model.updateOne({ parentId: Types.ObjectId(ids) }, { isDeleted: true });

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
                parentId: query.parentId ? Types.ObjectId(query.parentId) : '',
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        image: 1,
                        name: 1,
                        code: "$slug",
                        img: 1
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


    static async buildNestedStructure(parentId) {
        const search = {
            parentId: parentId ? Types.ObjectId(parentId) : '',
            isDeleted: false
        };
        clearSearch(search);
        const children = await model.aggregate([
            {
                $match: search,
            },
        ]);
        const resolvedChildren = await Promise.all(
            children.map(async child => ({
                value: child._id,
                label: `${child.name}`,
                children: child.length ? await this.buildNestedStructure(child._id) : [],
            }))
        );

        return resolvedChildren;
    }

    static async listAllWithParentAndChild() {
        let response = { data: [], status: false };

        const topParents = await model.find({ isDeleted: false, $or: [{ parentId: { $exists: false } }, { parentId: null }] });

        const result = await Promise.all(topParents.map(async parent => ({
            value: parent._id,
            label: `${parent.name} `,
            children: await this.buildNestedStructure(parent._id, true),
        })));

        response.data = result;
        response.status = true;
        return response;
    }
}

module.exports = typeService;
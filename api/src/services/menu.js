const { Types } = require("mongoose");
const model = require("../models/menu");
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper")
const categorService = require("./category")
const categorModel = require("../models/category");
const offerModel = require("../models/offer");
const attributeModel = require("../models/attribute");
const bogoModel = require("../models/BOGO");
class menuServices {
    static async details(_id) {
        const response = { data: {}, status: false };
        try {
            _id = Types.ObjectId(_id);
            response.data = await model.findOne({ _id })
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
                parentId: query.parentId ? Types.ObjectId(query.parentId) : { $exists: false },
                _id: query._id ? Types.ObjectId(query._id) : '',
                code: query.code ? query.code : "",
                isDeleted: false,
            };
            clearSearch(search);

            const $aggregate = [
                { $match: search },
                { $sort: { index: 1 } },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'productIds',
                        foreignField: '_id',
                        as: 'productDetails',
                        pipeline: [
                            {
                                $project: {
                                    name: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryIds',
                        foreignField: '_id',
                        as: 'categoryDetails',
                        pipeline: [
                            {
                                $project: {
                                    name: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'offers',
                        localField: 'offerIds',
                        foreignField: '_id',
                        as: 'offerDetails',
                        pipeline: [
                            {
                                $project: {
                                    title: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'bogos',
                        localField: 'bogoIds',
                        foreignField: '_id',
                        as: 'bogoDetails',
                        pipeline: [
                            {
                                $project: {
                                    title: 1
                                }
                            }
                        ]
                    }
                },
                // {
                //     // $project: {
                //     //     name: 1,
                //     //     code: 1,
                //     //     description: 1,
                //     // }
                // },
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
            docData.title = data.title;
            docData.linkType = data.linkType;
            docData.code = data.code;
            docData.parentId = data.parentId;
            docData.offerIds = data.offerIds;
            docData.bogoIds = data.bogoIds;
            docData.cascaderCategoryIds = data.cascaderCategoryIds;
            if (data.categoryIds?.length) {
                docData.categoryIds = data.categoryIds;
            }
            docData.customURL = data.customURL;
            docData.renderAttributes = data.renderAttributes;
            docData.attributeIds = data.attributeIds;
            docData.type = data.type;
            docData.tag = data.tag;
            docData.index = data.index;
            docData.status = data.status ?? true;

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

    // static async listFront(query = {}) {
    //     const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
    //     let response = { data: [], extra: { ...$extra }, status: false };

    //     try {
    //         const search = {
    //             _id: query._id ? Types.ObjectId(query._id) : '',
    //             isDeleted: false,
    //         };
    //         clearSearch(search);

    //         const $aggregate = [
    //             { $match: search },

    //             {
    //                 $lookup: {
    //                     from: "menu",
    //                     localField: "_id",
    //                     foreignField: "parentId",
    //                     as: "children",
    //                 },
    //             },
    //             {
    //                 $match: {
    //                     parentId: null, // To retrieve only root documents
    //                 },
    //             },
    //         ];
    //         response = await paginationAggregate(model, $aggregate, $extra);
    //         response.status = true;
    //         return response;
    //     } catch (err) {
    //         throw err;
    //     }
    // }

    static async buildNestedStructureForMenu(parentId) {

        const search = {
            parentId: parentId ? Types.ObjectId(parentId) : '',
            isDeleted: false
        };

        clearSearch(search);
        const children = await model.aggregate([
            {
                $match: search,
            },
            { $sort: { index: 1 } }
        ]);
        const resolvedChildren = await Promise.all(
            children.map(async child => {
                if (child.categoryIds && !child?.renderAttributes && child.type === "Category") {
                    const categoriesData = await categorModel.aggregate([
                        {
                            $match: {
                                _id: { $in: child.categoryIds?.map(v => Types.ObjectId(v)) },
                                status: true,
                                isDeleted: false
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                name: 1,
                                menuTitle:1,
                                slug: 1,
                            }
                        }
                    ]);
                    return {
                        _id: child._id,
                        code: child.code,
                        name: child.title,
                        type: child.type,
                        tag: child.tag,
                        categoriesData: categoriesData.slice(1)
                        // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                    }
                }
                else if (child.attributeIds && child?.renderAttributes === true) {
                    const attributeData = await attributeModel.aggregate([
                        {
                            $match: {
                                _id: { $in: child.attributeIds?.map(v => Types.ObjectId(v)) },
                                isDeleted: false
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                name: 1,
                                slug: "$code",
                            }
                        }
                    ]);
                    return {
                        _id: child._id,
                        code: child.code,
                        name: child.title,
                        type: child.type,
                        tag: child.tag,
                        attributeData
                        // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                    }
                }
                else if (child.offerIds && child.type === "Offer") {
                    const offerData = await offerModel.aggregate([
                        {
                            $match: {
                                _id: { $in: child.offerIds?.map(v => Types.ObjectId(v)) },
                                status: true,
                                isDeleted: false
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                name: "$title",
                                slug: "$code",
                            }
                        }
                    ]);
                    return {
                        _id: child._id,
                        code: child.code,
                        name: child.title,
                        type: child.type,
                        tag: child.tag,
                        offerData
                        // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                    }
                }
                else if (child.bogoIds && child.type === "Bogo") {
                    const bogoData = await bogoModel.aggregate([
                        {
                            $match: {
                                _id: { $in: child.bogoIds?.map(v => Types.ObjectId(v)) },
                                status: true,
                                isDeleted: false
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                name: "$title",
                                slug: "$slug",
                            }
                        }
                    ]);
                    return {
                        _id: child._id,
                        code: child.code,
                        name: child.title,
                        type: child.type,
                        tag: child.tag,
                        bogoData
                        // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                    }
                }
                else {
                    return undefined;
                }
            })
        );


        return resolvedChildren;
    }

    static async listFrontMenu() {
        try {
            let response = { data: [], status: false };

            const topParents = await model.find({ isDeleted: false, parentId: { $exists: false } }).sort({ index: 1 });

            const result = await Promise.all(topParents.map(async parent => {
                if (parent?.linkType === "Single") {
                    if (parent.type === "Category") {
                        // const categoriesData = (await categorService.listSubMenuCategory({_id: child.categoryIds}))?.data;
                        const categoriesData = await categorModel.aggregate([
                            {
                                $match: {
                                    _id: { $in: parent.categoryIds?.map(v => Types.ObjectId(v)) },
                                    status: true,
                                    isDeleted: false
                                },
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    menuTitle:1,
                                    slug: 1,
                                }
                            }
                        ]);
                        return {
                            _id: parent._id,
                            code: parent.code,
                            name: parent.title,
                            type: parent.type,
                            tag: parent.tag,
                            categoriesData
                        }
                    }
                    else if (parent.type === "Offer") {
                        const offerData = await offerModel.aggregate([
                            {
                                $match: {
                                    _id: { $in: parent.offerIds?.map(v => Types.ObjectId(v)) },
                                    status: true,
                                    isDeleted: false
                                },
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: "$title",
                                    slug: "$code",
                                }
                            }
                        ]);
                        return {
                            _id: parent._id,
                            code: parent.code,
                            name: parent.title,
                            type: parent.type,
                            tag: parent.tag,
                            offerData
                            // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                        }
                    }
                    else if (parent.type === "Bogo") {
                        const bogoData = await bogoModel.aggregate([
                            {
                                $match: {
                                    _id: { $in: parent.bogoIds?.map(v => Types.ObjectId(v)) },
                                    status: true,
                                    isDeleted: false
                                },
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: "$title",
                                    slug: "$slug",
                                }
                            }
                        ]);
                        return {
                            _id: parent._id,
                            code: parent.code,
                            name: parent.title,
                            type: parent.type,
                            tag: parent.tag,
                            bogoData
                            // children: child.length ? await this.buildNestedStructure(child._id) : undefined,
                        }
                    }
                    else if (parent.type === "Custom") {
                        return {
                            _id: parent._id,
                            code: parent.code,
                            name: parent.title,
                            customURL: parent.customURL,
                            type: parent.type,
                            tag: parent.tag,
                        }
                    }
                } else {
                    return ({
                        _id: parent._id,
                        code: parent.code,
                        name: parent.title,
                        tag: parent.tag,
                        categoryForMainLink: [],
                        offerForMainLink: [],
                        attributeForMainLink: [],
                        children: await this.buildNestedStructureForMenu(parent._id, true),
                    })
                }
            }));

            for (const v of result) {
                const childrens = v?.children;
                if (childrens?.length) {
                    for (const x of childrens) {
                        if (x.categoriesData?.length) {
                            v.categoryForMainLink = [...v.categoryForMainLink, ...x.categoriesData?.map(cat => cat?.slug)]
                        } else if (x.offerData?.length) {
                            v.offerForMainLink = [...v.offerForMainLink, ...x.offerData?.map(cat => cat?.slug)]
                        } else if (x.attributeData?.length) {
                            v.attributeForMainLink = [...v.attributeForMainLink, ...x.attributeData?.map(cat => cat?.slug)]
                        }
                    }
                }
            }
            response.data = result;
            response.status = true;
            return response;
        } catch (error) {
            throw new Error(error)
        }
    }
}

module.exports = menuServices;
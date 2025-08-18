const blogCategoryModel = require('../models/blogcategory');
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper");
const { Types } = require('mongoose');

class Category {

    static async categorySave(data) {
        const _id = data._id;
        const response = { data: {}, status: false };

        try {
            const docData = _id ? await blogCategoryModel.findById(_id) : new blogCategoryModel();

            docData.parentId = data.parentId;
            docData.name = data.name;
            docData.tags = data.tags;
            docData.slug = data.slug;
            docData.menuTitle = data.menuTitle;
            docData.img = data.img;
            docData.picture = data.picture;
            docData.status = data.status ?? docData.status;
            docData.isTop = data.isTop ?? docData.isTop;

            await docData.save();

            response.data = docData;
            response.status = true;

            return response;
        } catch (err) {
            throw err;
        }
    }

    static async categoryList(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Array.isArray(query._id) ? { $in: query._id?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query._id) : '',
                parentId: query.parentId ? Types.ObjectId(query.parentId) : '',
                name: query.name ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug } : query.slug : "",
                isTop: query.isTop ? (query.isTop * 1 ? true : false) : '',
                isDeleted: false
            };
            clearSearch(search);

            if (query.showOnlyParent) {
                search.parentId = { $exists: false };
            }
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        _id: 1,
                        status: 1,
                        name: 1,
                        tags: 1,
                        picture: 1,
                        slug: 1,
                        img: 1,
                        parentId: 1,
                        menuTitle: 1
                    }
                }

            ];
            response = await paginationAggregate(blogCategoryModel, $aggregate, $extra);
            if (query.showWithParent) {
                let res = [];
                for (const v of response.data) {
                    if (v.parentId) {
                        res.push([v.parentId, v._id]);
                    } else {
                        const categoryData = await blogCategoryModel.findOne({ parentId: v._id, isDeleted: false });
                        if (categoryData?._id && categoryData?.parentId) {
                            res.push([categoryData.parentId, categoryData._id]);
                        }
                    }
                }
                response.data = res;
            }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async listFront(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Array.isArray(query._id) ? { $in: query._id?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query._id) : '',
                parentId: query.parentId ? Types.ObjectId(query.parentId) : '',
                name: query?.name ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                isTop: query.isTop ? (query.isTop * 1 ? true : false) : '',
                status: true,
                isDeleted: false
            };
            clearSearch(search);
            if (query.isAll && query.parentId === undefined) {
                delete search.parentId;
            }
            const $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        _id: 1,
                        parentId: 1,
                        name: 1,
                        tags: 1,
                        isTop: 1,
                        slug: 1,
                        img: 1,

                    }
                }

            ];

            response = await paginationAggregate(blogCategoryModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async listSubMenuCategory(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: 1 };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                // _id: query._id  ? { $in: query._id?.map(v => Types.ObjectId(v)) } : '',
                status: true,
                isDeleted: false
            };
            clearSearch(search);
            const $aggregate = [
                { $match: { search } },
                // { $sort: { _id: -1 } },
                // {
                //     $project: {
                //         _id: 1,
                //         parentId: 1,
                //         name: 1,
                //         tags: 1,
                //         isTop: 1,
                //         slug: 1,
                //     }
                // }

            ];
            response = await paginationAggregate(blogCategoryModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async buildNestedStructureForMenu(parentId) {
        const search = {
            parentId: parentId ? Types.ObjectId(parentId) : '',
            isDeleted: false
        };

        clearSearch(search);
        const children = await blogCategoryModel.aggregate([
            {
                $match: search,
            },
        ]);
        const resolvedChildren = await Promise.all(
            children.map(async child => ({
                _id: child?._id,
                slug: child.slug,
                name: child.name,
                tags: child.tags,
                children: child.length ? await this.buildNestedStructure(child._id) : [],
            }))
        );

        return resolvedChildren;
    }

    static async listFrontMenu() {
        let response = { data: [], status: false };

        const topParents = await blogCategoryModel.find({ isDeleted: false, parentId: { $exists: false } });

        const result = await Promise.all(topParents.map(async parent => ({
            _id: parent?._id,
            slug: parent.slug,
            name: parent.name,
            tags: parent.tags,
            children: await this.buildNestedStructureForMenu(parent._id, true),
        })));

        response.data = result;
        response.status = true;
        return response;
    }

    static async categoryDetails(_id) {
        const response = { data: {}, status: false };
        try {
            response.data = (await blogCategoryModel.findById({
                _id: _id
            }))?.toObject();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async categoryDetailsBySlug(slug) {
        const response = { data: {}, status: false };
        try {
            response.data = (await blogCategoryModel.findOne({
                isDeleted: false,
                slug: slug
            }))?.toObject();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async categoryDelete(ids) {
        const response = { status: false, ids: [] };
        try {
            if (Array.isArray(ids)) {
                await blogCategoryModel.updateMany({ $or: [{ _id: { $in: ids } }] }, { isDeleted: true })

            }
            else if (typeof ids === "string") {
                await blogCategoryModel.updateOne({ _id: Types.ObjectId(ids) }, { isDeleted: true });
                response.id = ids
            }
            response.status = true;
            response.id = ids

            return response;
        } catch (error) {
            throw error;
        }

    }

    static async buildNestedStructure(parentId) {
        const search = {
            parentId: parentId ? Types.ObjectId(parentId) : '',
            isDeleted: false
        };

        clearSearch(search);
        const children = await blogCategoryModel.aggregate([
            {
                $match: search,
            },
        ]);
        const resolvedChildren = await Promise.all(
            children.map(async child => ({
                value: child._id,
                label: `${child.name} (${child.menuTitle || child.name})`,
                children: child.length ? await this.buildNestedStructure(child._id) : [],
            }))
        );

        return resolvedChildren;
    }

    static async listAllWithParentAndChild() {
        let response = { data: [], status: false };

        const topParents = await blogCategoryModel.find({ isDeleted: false, parentId: { $exists: false } });

        const result = await Promise.all(topParents.map(async parent => ({
            value: parent._id,
            label: `${parent.name} (${parent.menuTitle || parent.name})`,
            children: await this.buildNestedStructure(parent._id, true),
        })));

        response.data = result;
        response.status = true;
        return response;
    }
}

module.exports = Category;
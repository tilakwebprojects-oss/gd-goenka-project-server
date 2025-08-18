const { Types } = require('mongoose');
const ProductModel = require('../models/product');
const { clearSearch, removeSpecialChars, commaSepratedToList, genFileUrl } = require('../utilities/Helper');
const { paginationAggregate } = require('../utilities/pagination');
const offerService = require('./offer');
const brandModel = require('../models/brand');
const attributeModel = require('../models/attribute');
const categoryModel = require('../models/category');
const productColorModel = require('../models/productColor');
const productSizeVaraintModel = require('../models/productColorSize');
const sizeModel = require('../models/size');
const bogoModel = require('../models/BOGO');
const categoryServices = require("./category");
const _ = require('lodash');
const sizeCategoryModel = require('../models/sizeCategory');
const colorModel = require('../models/color');
class ProductService {

    static async details(_id) {
        const response = { data: {}, status: false };

        try {
            _id = Types.ObjectId(_id);
            response.data = await ProductModel.findById(_id);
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
            if (query.excludeAlreadyBOGO === '1') {
                query.excludeIds = (await bogoModel.find({ isDeleted: false, status: true }))?.map(v => v.productIds)?.flatMap(v => v)
            }
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : Array.isArray(query.excludeIds) ? { $nin: query.excludeIds.map(v => Types.ObjectId(v)) } : '',
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                slug: query.slug ? Array.isArray(query.slug) ? { $in: query.slug.map(v => v) } : query.slug : "",
                mostViewedIndex: query.mostViewedIndex ? query.mostViewedIndex : "",
                newArrivalIndex: query.newArrivalIndex ? query.newArrivalIndex : "",
                bestSellingIndex: query.bestSellingIndex ? query.bestSellingIndex : "",
                productCode: query.productCode ? query.productCode : "",
                hsnCode: query.hsnCode ? query.hsnCode : "",
                categoryIds: query.categoryIds ? Array.isArray(query.categoryIds) ? { $in: query.categoryIds?.map(v => Array.isArray(v) && v.map(vv => Types.ObjectId(vv))) } : Types.ObjectId(query.categoryIds) : '',
                attributeIds: query.attributeIds ? Array.isArray(query.attributeIds) ? { $in: query.attributeIds?.map(v => Array.isArray(v) && v.map(vv => Types.ObjectId(vv))) } : Types.ObjectId(query.attributeIds) : '',
                isDeleted: false,
            };
            clearSearch(search);
            let $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "brands",
                        localField: "brandId",
                        foreignField: "_id",
                        as: "brandDetails",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    slug: 1,
                                    logoUrl: 1
                                },
                            },
                        ],
                    },
                },
                { $unwind: { path: "$brandDetails" } },
                {
                    $project: {
                        categoryIds: 1,
                        brandId: 1,
                        attributeIds: 1,
                        name: 1,
                        slug: 1,
                        description: 1,
                        sizeCategoryId: 1,
                        rating: 1,
                        paymentMethods: 1,
                        returnAvalible: 1,
                        productCode: 1,
                        hsnCode: 1,
                        metaTitle: 1,
                        metaDescription: 1,
                        mostViewedIndex: 1,
                        newArrivalIndex: 1,
                        bestSellingIndex: 1,
                        gst: 1,
                        status: 1,
                        groupShow: 1,
                        brandDetails: 1,
                        returnDays: 1,
                        additionalInfo: 1,
                        dimensions: 1,
                        weight: 1,
                        weightUnit: 1,
                        noOfSetItems: 1,
                        noOfSetItemsPrice: 1,
                        customOffers: 1
                    }
                },
            ];
            response = await paginationAggregate(ProductModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
    static async findMyFitProducts(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                slug: query.slug ? query.slug : "",
                brandId: query.brandId ? Types.ObjectId(query.brandId) : "",
                isDeleted: false
            };

            clearSearch(search);

            const productColorSizeSearch = {
                cupSizeId: query.cupSizeId ? Types.ObjectId(query.cupSizeId) : '',
                sizeId: query.sizeId ? Types.ObjectId(query.sizeId) : '',
                status: true,
                isDeleted: false
            };
            clearSearch(productColorSizeSearch);

            let $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $lookup: {
                        from: "brands",
                        localField: "brandId",
                        foreignField: "_id",
                        as: "brandDetails",
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    slug: 1,
                                    logoUrl: 1
                                },
                            },
                        ],
                    },
                },
                { $unwind: { path: "$brandDetails" } },
                {
                    $lookup: {
                        from: 'product_colors',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColors',
                        pipeline: [
                            { $match: { status: true, isDeleted: false } },
                            {
                                $project: {
                                    originalPrice: "$mrp",
                                    price: 1,
                                    color: 1,
                                    code: 1,
                                    slug: 1,
                                    thumbnailPicture: 1,
                                    shadePicture: 1,
                                    isDefault: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'product_color_sizes',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColorsSize',
                        pipeline: [
                            { $match: productColorSizeSearch },
                        ]
                    },
                },
                // { $unwind: { path: "$productColorsSize" } },
                {
                    $project: {
                        brandId: 1,
                        name: 1,
                        slug: 1,
                        sizeCategoryId: 1,
                        rating: 1,
                        productCode: 1,
                        hsnCode: 1,
                        metaTitle: 1,
                        gst: 1,
                        status: 1,
                        brandDetails: 1,
                        productColorsSize: 1,
                        productColors: 1,
                    }
                },
            ];
            response = await paginationAggregate(ProductModel, $aggregate, $extra);

            response.data = response.data?.filter(v => v.productColorsSize.length).slice(0, 5);
            response.data.forEach(v => delete v.productColorsSize);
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
                name: query.key ? { '$regex': new RegExp(query.key || ''), $options: 'i' } : '',
                categoryIds: query.categoryId
                    ? Array.isArray(query.categoryId)
                        ? {
                            $elemMatch: {
                                $in: query.categoryId.map(innerArr => innerArr?.map(v => Types.ObjectId(v)))
                            }
                        }
                        : {
                            $in: query.categoryId.map(v => Types.ObjectId(v))
                        }
                    : '',
                attributeIds: query.attributeId ? Array.isArray(query.attributeId) ? { $in: query.attributeId?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.attributeId) : '',
                brandId: query.brandId ? Array.isArray(query.brandId) ? { $in: query.brandId?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query.brandId) : '',
                status: true,
                isDeleted: false
            };
            if (query.excludeSelf) {
                search._id = { '$ne': Types.ObjectId(query._id) };
            }
            clearSearch(search);
            const sortBy = {
                mostViewedIndex: query.viewsort !== "NA" ? (query.viewsort ? query.viewsort : '') : '',
                _id: query.arrivalsort !== "NA" ? (query.arrivalsort ? query.arrivalsort : '') : '',
                bestSellingIndex: query.bestseller !== "NA" ? (query.bestseller ? query.bestseller : '') : '',
                _id: -1,
            };

            clearSearch(sortBy);
            const productColorSizeSearch = {
                cupSizeId: query.cupSizeIds ? Array.isArray(query.cupSizeIds) && query.cupSizeIds.length > 0 ? { $in: query.cupSizeIds?.map(v => Types.ObjectId(v)) } : !Array.isArray(query.cupSizeIds) ? Types.ObjectId(query.cupSizeIds) : '' : '',
                sizeId: query.sizeIds ? Array.isArray(query.sizeIds) && query.sizeIds.length > 0 ? { $in: query.sizeIds?.map(v => Types.ObjectId(v)) } : !Array.isArray(query.sizeIds) ? Types.ObjectId(query.sizeIds) : '' : '',
                status: true,
                isDeleted: false
            };
            const productColorSearch = {
                colorIds: query.colorId ? Array.isArray(query.colorId) && query.colorId.length > 0 ? { $in: query.colorId?.map(v => Types.ObjectId(v)) } : !Array.isArray(query.colorId) ? Types.ObjectId(query.colorId) : '' : '',
                status: true,
                isDeleted: false
            };
            clearSearch(productColorSizeSearch);
            clearSearch(productColorSearch);
            let $aggregate = [
                { $match: search },
                {
                    $lookup: {
                        from: 'product_colors',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColors',
                        pipeline: [
                            { $match: productColorSearch },
                            {
                                $lookup: {
                                    from: 'colors',
                                    localField: 'colorId',
                                    foreignField: '_id',
                                    as: 'colors',
                                    pipeline: [
                                        {
                                            $project: {
                                                image: 1,
                                                name: 1,
                                                code: 1
                                            }
                                        }
                                    ]
                                },
                            },
                            { $unwind: { path: "$colors", preserveNullAndEmptyArrays: true } }, // cahnge it to false
                            {
                                $project: {
                                    originalPrice: "$mrp",
                                    price: 1,
                                    color: 1,
                                    code: 1,
                                    slug: 1,
                                    thumbnailPicture: 1,
                                    shadePicture: 1,
                                    pictures: 1,
                                    isDefault: 1,
                                    variantType: 1,
                                    packLabel: 1,
                                    packCode: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $match: {
                        "productColors": { $ne: [] }  // Filter out documents with an empty 'productColors' array
                    },
                    hidden: !productColorSearch.colorIds
                },
                {
                    $lookup: {
                        from: 'product_color_sizes',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColorsSize',
                        pipeline: [
                            { $match: productColorSizeSearch },
                        ]
                    },
                    hidden: !productColorSizeSearch.cupSizeId && !productColorSizeSearch.sizeId
                },
                {
                    $match: {
                        "productColorsSize": { $ne: [] }  // Filter out documents with an empty 'productColorsSize' array
                    },
                    hidden: !productColorSizeSearch.cupSizeId && !productColorSizeSearch.sizeId
                },
                {
                    $project: {
                        name: 1,
                        rating: {
                            show: "$rating.show",
                            avg: { $cond: ["$rating.show", { $cond: ["$rating.avg", "$rating.avg", 0] }, 0] },
                            count: { $cond: ["$rating.show", { $cond: ["$rating.count", "$rating.count", 0] }, 0] }
                        },
                        slug: 1,
                        productColors: 1,
                        categoryChildrenIds: 1,
                        cupSizeDetails: 1,
                        groupShow: 1,
                        productColorsSize: 1,
                        forUnwind: {
                            $cond: {
                                if: { $eq: ["$groupShow", false] },
                                then: "$productColors",
                                else: null
                            }
                        },
                    }
                },
                { $unwind: { path: "$forUnwind", preserveNullAndEmptyArrays: true } },

                { $sort: { ...sortBy } },
            ].filter(v => !v?.hidden).map(v => {
                delete v.hidden;
                return v;

            });
            let { data: productsList, extra: extraInfo } = (await paginationAggregate(ProductModel, $aggregate, $extra))

            productsList = productsList?.filter(v => v.productColors.length > 0); // remove those docs which dont have any data in productColors
            productsList = productsList.map(v => {
                if (!v?.groupShow) {
                    v.productColors = [v.forUnwind];
                }
                delete v.forUnwind;
                delete v.groupShow;
                return v;
            });

            const categoryChildrenIds = [];
            productsList?.map(v => {
                if (v.categoryChildrenIds) {
                    v.categoryChildrenIds.map(vv => {
                        categoryChildrenIds.push(vv.toString());
                    })
                }
            })

            const { data: offerData } = await offerService.listFront({ isAll: 1, categoryChildrenIds: categoryChildrenIds, productId: productsList?.map(v => v._id?.toString()), _id: query?.offersId });
            productsList = productsList.map(product => {
                const productOffer = offerData.find(offer => {
                    if (offer?.productIds?.length && offer?.productIds?.map(v => v?.toString())?.includes(product._id.toString())) {
                        return true;
                    } else if (
                        offer?.categoryChildrenIds?.length
                        && _.intersection(offer?.categoryChildrenIds?.map(v => v.toString()), product.categoryChildrenIds.map(v => v.toString()))
                    ) {
                        return true;
                    } else {
                        return false;
                    }
                });
                if (!query.showOfferProductForFilter) {
                    const defaultExist = product?.productColors?.find(v => v?.isDefault);

                    product.productColors = product?.productColors?.map((colorData, i) => {
                        return ({
                            ...colorData,
                            offerPercentage: productOffer?.discountPercent || 0,
                            originalPrice: colorData?.price,
                            price: this.calculateAndRound(colorData?.price, (productOffer?.discountPercent || 0)),
                            isDefault: defaultExist ? colorData?.isDefault : i == 0
                        });
                    });

                    return product;
                }
                if (query.showOfferProductForFilter && productOffer?._id.toString()) {
                    return product;
                }
            });

            productsList = productsList.filter(v => v != null || v != undefined);
            if (query?.lowtohigh) {
                productsList.forEach(item => {
                    const defaultItem = item.productColors.find(color => color.isDefault);
                    item.defaultPrice = defaultItem ? defaultItem.price : Number.MAX_VALUE;
                });
                productsList.sort((a, b) => a.defaultPrice - b.defaultPrice);

                productsList.forEach(item => delete item.defaultPrice);
            }
            if (query?.hightolow) {
                productsList.forEach(item => {
                    const defaultItem = item.productColors.find(color => color.isDefault);
                    item.defaultPrice = defaultItem ? defaultItem.price : Number.MIN_VALUE;
                });
                productsList.sort((a, b) => b.defaultPrice - a.defaultPrice);

                productsList.forEach(item => delete item.defaultPrice);
            }

            response.data = productsList;
            response.extra = extraInfo;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static calculateAndRound(originalPrice, offerPercentage = 0) {
        return Math.round(originalPrice - (originalPrice * offerPercentage) / 100);
    }

    static async listProductSize(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };
        try {
            const search = {
                _id: query.productId ? Types.ObjectId(query.productId) : '',
                status: true,
                isDeleted: false
            };

            clearSearch(search);
            let $aggregate = [
                { $match: search },
                {
                    $lookup: {
                        from: 'product_colors',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColorDetails',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'product_color_sizes',
                                    localField: '_id',
                                    foreignField: 'productColorId',
                                    as: 'productVariantDetails',
                                    pipeline: [
                                        {
                                            $lookup: {
                                                from: 'sizes',
                                                localField: 'sizeId',
                                                foreignField: '_id',
                                                as: 'sizeDetails',
                                                pipeline: [
                                                    {
                                                        $project: {
                                                            isDeleted: 0,
                                                            status: 0,
                                                            _id: 0,
                                                            createdAt: 0,
                                                            updatedAt: 0,
                                                            __v: 0
                                                        }
                                                    }
                                                ]
                                            }
                                        },
                                        {
                                            $project: {
                                                sizeDetails: 1,
                                                inventory: 1,
                                                cupSizeId: 1,
                                                productColorId: 1
                                            }
                                        }
                                    ]
                                },
                            },
                            {
                                $project: {
                                    thumbnailPicture: 1,
                                    color: 1,
                                    shadePicture: 1,
                                    isDefault: 1,
                                    productVariantDetails: 1
                                }
                            }
                        ]
                    }
                },
                {
                    $project: {
                        productColorDetails: 1,
                        cupSizeId: 1,
                    }
                },
            ];
            response = await paginationAggregate(ProductModel, $aggregate, $extra);
            // response.data = productsList.data.map((v, i) => ({
            //     _id: v._id,
            //     productColorDetails: v.productColorDetails?.map(color => ({
            //         ...color,
            //         productVariantDetails: color.productVariantDetails?.map(variant => ({
            //             productColorId: variant?.productColorId,
            //             productColorSizeId: variant?._id,
            //             outOfStock: !variant?.inventory,
            //             sizeDetails: variant?.sizeDetails.map(eachSize => ({
            //                 name: eachSize?.name,
            //                 slug: eachSize?.slug,
            //                 type: eachSize?.type,
            //                 cup: eachSize?.cup?.map(cupItem => {
            //                     if (variant.cupSizeId.toString() === cupItem._id.toString()) {
            //                         return { ...cupItem, isAvailable: true }
            //                     } else {
            //                         return { ...cupItem, isAvailable: false }

            //                     }
            //                 }),
            //             }))
            //         })),
            //     })),
            //     isHeart: v?.isHeart
            // }))
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async listRange(query = {}) {

        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                categoryIds: query.categoryId !== "NA" ? (query.categoryId ? Types.ObjectId(query.categoryId) : '') : '',
                status: true,
                isDeleted: false

            };

            clearSearch(search);

            let $aggregate = [
                { $match: search },
                // { $sort: { _id: -1 } },
                {
                    "$group": {
                        "_id": null,
                        "max": { "$max": "$variants.price" },
                        "min": { "$min": "$variants.price" }
                    }
                },

            ];
            response = await paginationAggregate(ProductModel, $aggregate, $extra);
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
            const docData = _id ? await ProductModel.findById(_id) : new ProductModel();
            docData.categoryIds = data.categoryIds;
            docData.brandId = data.brandId;
            docData.attributeIds = data.attributeIds;
            docData.name = data.name;
            docData.slug = data.slug;
            docData.description = data.description;
            docData.sizeCategoryId = data.sizeCategoryId;
            docData.rating = data.rating;
            docData.paymentMethods = data.paymentMethods;
            docData.returnAvalible = data.returnAvalible;
            docData.productCode = data.productCode;
            docData.hsnCode = data.hsnCode;
            docData.metaTitle = data.metaTitle;
            docData.metaDescription = data.metaDescription;
            docData.mostViewedIndex = data.mostViewedIndex;
            docData.newArrivalIndex = data.newArrivalIndex;
            docData.bestSellingIndex = data.bestSellingIndex;
            docData.gst = data.gst;
            docData.customOffers = data.customOffers;
            docData.additionalInfo = data.additionalInfo;
            docData.returnDays = data.returnDays;
            docData.dimensions = data.dimensions;
            docData.weight = data.weight;
            docData.weightUnit = data.weightUnit;
            docData.groupShow = data.groupShow;
            docData.status = data.status;

            await docData.save();

            response.data = docData;
            response.status = true;

            return response;

        } catch (err) {
            throw err;
        }
    }
    static async duplicateProduct(data) {
        const _id = data._id;
        const response = { data: {}, status: false };

        try {
            const existingProduct = await ProductModel.findById(_id)
            const docData = new ProductModel();
            docData.categoryIds = existingProduct?.categoryIds;
            docData.brandId = existingProduct?.brandId;
            docData.attributeIds = existingProduct?.attributeIds;
            docData.name = existingProduct?.name;
            docData.slug = existingProduct?.slug + "-copy";
            docData.description = existingProduct?.description;
            docData.sizeCategoryId = existingProduct?.sizeCategoryId;
            docData.rating = existingProduct?.rating;
            docData.paymentMethods = existingProduct?.paymentMethods;
            docData.returnAvalible = existingProduct?.returnAvalible;
            docData.productCode = existingProduct?.productCode;
            docData.hsnCode = existingProduct?.hsnCode;
            docData.metaTitle = existingProduct?.metaTitle;
            docData.metaDescription = existingProduct?.metaDescription;
            docData.mostViewedIndex = existingProduct?.mostViewedIndex;
            docData.newArrivalIndex = existingProduct?.newArrivalIndex;
            docData.bestSellingIndex = existingProduct?.bestSellingIndex;
            docData.gst = existingProduct?.gst;
            docData.additionalInfo = existingProduct?.additionalInfo;
            docData.returnDays = existingProduct?.returnDays;
            docData.dimensions = existingProduct?.dimensions;
            docData.weight = existingProduct?.weight;
            docData.weightUnit = existingProduct?.weightUnit;
            docData.status = existingProduct?.status;

            await docData.save();

            // For Color
            const existingProductColor = await productColorModel.find({ productId: Types.ObjectId(_id), isDeleted: false });
            for (const v of existingProductColor) {
                const docs = new productColorModel();

                docs.productId = docData?._id;
                docs.color = v?.color;
                docs.code = v?.code;
                docs.colorIds = v?.colorIds;
                docs.price = v?.price;
                docs.mrp = v?.mrp;
                docs.pictures = v?.pictures;
                docs.thumbnailPicture = v?.thumbnailPicture;
                docs.shadePicture = v?.shadePicture;
                docs.colorUniqueCode = v?.colorUniqueCode;
                docs.status = v.status;
                await docs.save();

                const sizeVariants = await productSizeVaraintModel.find({ productId: Types.ObjectId(v?.productId), productColorId: Types.ObjectId(v?._id) });
                for (const vv of sizeVariants) {
                    const sizeDoc = new productSizeVaraintModel();
                    sizeDoc.productId = docs?.productId;
                    sizeDoc.productColorId = docs?._id;
                    sizeDoc.sizeId = vv.sizeId;
                    sizeDoc.cupSizeId = vv.cupSizeId;
                    sizeDoc.code = vv.code;
                    sizeDoc.inventory = vv.inventory;
                    sizeDoc.status = vv.status;
                    sizeDoc.isDefault = vv.isDefault;

                    await sizeDoc.save();

                }
            }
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
                await ProductModel.updateMany({ _id: { $in: ids } }, { isDeleted: true });
            } else if (typeof ids === 'string') {
                await ProductModel.findOneAndUpdate({ _id: ids }, { isDeleted: true });
                response.id = ids
            }

            response.status = true;
            response.ids = ids;

            return response;
        } catch (err) {
            throw err;
        }
    }

    static async productDetails(query = {}) {
        let response = { data: {}, status: false };
        try {
            const search = { slug: query.slug ? query.slug : "", status: true, isDeleted: false };

            clearSearch(search);

            const $aggregate = [
                { $match: search },
                {
                    $lookup: {
                        from: 'product_colors',
                        localField: '_id',
                        foreignField: 'productId',
                        as: 'productColors',
                        pipeline: [
                            { $match: { status: true, isDeleted: false } },
                            {
                                $lookup: {
                                    from: 'product_color_sizes',
                                    localField: '_id',
                                    foreignField: 'productColorId',
                                    as: 'sizeList',
                                    pipeline: [
                                        { $match: { status: true, isDeleted: false } },
                                        {
                                            $lookup: {
                                                from: 'sizes',
                                                localField: 'sizeId',
                                                foreignField: '_id',
                                                as: 'sizeDetails',
                                                let: { cupSizeId: "$cupSizeId" },
                                                pipeline: [
                                                    { $match: { status: true, isDeleted: false } },
                                                    {
                                                        $project: {
                                                            number: 1,
                                                            code: 1,
                                                            cup: {
                                                                $first: {
                                                                    $filter: {
                                                                        input: "$cup",
                                                                        as: "v",
                                                                        cond: { $eq: ["$$v._id", "$$cupSizeId"] }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                ]
                                            }
                                        },
                                        { $unwind: { path: "$sizeDetails", preserveNullAndEmptyArrays: false } },
                                        {
                                            $project: {
                                                instock: { $cond: [{ $gt: ["$inventory", 0] }, true, false] },
                                                code: 1,
                                                isDefault: 1,
                                                sizeCode: "$sizeDetails.code",
                                                cupCode: "$sizeDetails.cup.code",
                                                sizeNumber: "$sizeDetails.number",
                                                cupNumber: "$sizeDetails.cup.name"
                                            }
                                        },
                                    ]
                                }
                            },
                            {
                                $project: {
                                    color: 1,
                                    code: 1,
                                    slug: 1,
                                    thumbnailPicture: 1,
                                    shadePicture: 1,
                                    isDefault: 1,
                                    pictures: 1,
                                    sizeList: 1,
                                    originalPrice: "$mrp",
                                    price: 1,
                                    variantType: 1,
                                    packLabel: 1,
                                }
                            }
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'product_attributes',
                        localField: 'attributeIds',
                        foreignField: '_id',
                        as: 'attributes',
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    code: 1,
                                    description: 1
                                }
                            },
                        ]
                    }
                },
                {
                    $lookup: {
                        from: 'brands',
                        localField: 'brandId',
                        foreignField: '_id',
                        as: 'brandDetails',
                        pipeline: [
                            {
                                $project: {
                                    name: 1,
                                    logo: 1,
                                }
                            },
                        ]
                    }
                },
                { $unwind: { path: "$brandDetails", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        name: 1,
                        rating: {
                            show: "$rating.show",
                            avg: { $cond: ["$rating.show", { $cond: ["$rating.avg", "$rating.avg", 0] }, 0] },
                            count: { $cond: ["$rating.show", { $cond: ["$rating.count", "$rating.count", 0] }, 0] }
                        },
                        slug: 1,
                        productColors: 1,
                        cupSizeDetails: 1,
                        offerDetails: 1,
                        productCode: 1,
                        hsnCode: 1,
                        description: 1,
                        sizeCategoryId: 1,
                        paymentMethods: 1,
                        returnAvalible: 1,
                        metaTitle: 1,
                        metaDescription: 1,
                        attributes: 1,
                        additionalInfo: 1,
                        dimensions: 1,
                        weight: 1,
                        categoryInfo: 1,
                        weightUnit: 1,
                        sizeCategoryId: 1,
                        customOffers: 1,
                        brandName: "$brandDetails.name"
                    }
                },
            ];
            let productsList = (await ProductModel.aggregate($aggregate))
            let categoryData = await ProductModel.aggregate([
                { $match: search },
                {
                    $unwind: "$categoryIds"
                },
                {
                    $unwind: "$categoryIds"
                },
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'categoryIds',
                        foreignField: '_id',
                        as: 'categoryInfo'
                    }
                },
                {
                    $unwind: "$categoryInfo"
                },
                {
                    $group: {
                        _id: '$_id',
                        categoryInfo: { $push: "$categoryInfo" },
                    }
                },
            ])
            const { data: offerData } = await offerService.listFront({ isAll: 1, productId: productsList?.map(v => v._id?.toString()), _id: query?.offersId });
            productsList = productsList.map(product => {

                const productOffer = offerData.find(offer => offer?.productIds?.map(v => v?.toString())?.includes(product._id.toString()));
                if (!query.showOfferProductForFilter) {
                    const defaultExist = product?.productColors?.find(v => v.isDefault);
                    product.productColors = product?.productColors?.map((colorData, i) => {
                        return ({
                            ...colorData,
                            originalPrice: productOffer?.discountPercent ? colorData.price : colorData.originalPrice,
                            price: this.calculateAndRound(colorData.price, (productOffer?.discountPercent || 0)),
                            isDefault: defaultExist ? colorData.isDefault : i == 0
                        });
                    });

                    return product;
                }
                if (query.showOfferProductForFilter && productOffer?._id.toString()) {
                    return product;
                }
            });
            response.data = { ...productsList?.[0], categoryInfo: categoryData?.[0]?.categoryInfo };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async productList(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
        let response = { data: [], extra: { ...$extra }, status: false };

        try {
            const search = {
                _id: query._id ? Types.ObjectId(query._id) : '',
                name: { '$regex': new RegExp(query.key || ''), $options: 'i' },
                isDeleted: false
            };

            clearSearch(search);

            let $aggregate = [
                { $match: search },
                { $sort: { _id: -1 } },
                {
                    $project: {
                        brandId: 1,
                        name: 1,
                        subName: 1,
                        thumbImg: 1,
                        price: 1,
                        status: 1,
                    }
                },
            ];

            response = await paginationAggregate(ProductModel, $aggregate, $extra);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    // Bulk Upload Function: 
    static async saveBulk(data) {
        const response = { data: {}, status: false };
        try {

            // Loop through Each Row :
            let productId = "";
            let sizeCategoryId = "";
            let productColorId = "";
            for (const row of data) {
                if (row["Row Type"] === "Product") {
                    // check if product already exist or not
                    const sizeCategoryData = await sizeCategoryModel.findOne(
                        {
                            code: removeSpecialChars(row["Product Category"])?.trim(),
                            isDeleted: false
                        }) || new sizeCategoryModel();
                    sizeCategoryData.name = row["Product Category"]?.trim();
                    sizeCategoryData.code = removeSpecialChars(row["Product Category"])?.trim();

                    await sizeCategoryData.save();
                    sizeCategoryId = sizeCategoryData?._id
                    let finalObj = await ProductModel.findOne({ slug: removeSpecialChars(row["Name"]?.trim()), isDeleted: false, status: true }) || new ProductModel();
                    // -------------------Adding Direct Insertion Data-------------
                    finalObj.sizeCategoryId = sizeCategoryId;
                    finalObj.name = row["Name"]?.trim();
                    finalObj.slug = removeSpecialChars(row["Name"]?.trim());
                    finalObj.description = row["Description"]?.trim();
                    finalObj.paymentMethods = commaSepratedToList(row["Payment Methods"]?.trim())?.data?.map(v => v.trim());
                    finalObj.returnAvalible = row["Return Available"]?.trim() === "YES" ? true : false;
                    finalObj.productCode = row["Product Code"]?.trim();
                    finalObj.metaTitle = row["Meta Title"]?.trim();
                    finalObj.metaDescription = row["Meta Description"]?.trim();
                    finalObj.mostViewedIndex = Number(row["Most Viewed Index"]?.trim());
                    finalObj.newArrivalIndex = Number(row["New Arrival Index"]?.trim());
                    finalObj.bestSellingIndex = Number(row["Best Selling Index"]?.trim());
                    finalObj.gst = Number(row["GST"]?.trim());
                    finalObj.returnDays = Number(row["Return Days"]?.trim());
                    finalObj.rating.show = row["Show Rating"]?.trim() === "YES" ? true : false;
                    finalObj.rating.avg = Number(row["Average Rating"]?.trim());
                    finalObj.rating.count = Number(row["Rating Count"]?.trim());
                    finalObj.hsnCode = Number(row["HSN code"]?.trim());
                    finalObj.weightUnit = Number(row["Package Weight Unit"]?.trim());
                    finalObj.weight = Number(row["Package Weight"]?.trim()) || "Kg";
                    finalObj.dimensions.len = Number(row["Package Length"]?.trim());
                    finalObj.dimensions.width = Number(row["Package Width"]?.trim());
                    finalObj.dimensions.height = Number(row["Package Height"]?.trim());
                    finalObj.dimensions.unit = row["Package Dimensions Unit"]?.trim() || "Cm"
                    finalObj.additionalInfo = row["Additional Information"]?.trim() !== 'NULL' ? (row["Additional Information"]?.trim())?.split(',')?.map(x => {
                        let d = x.split('->');
                        return {
                            title: d[0]?.trim(),
                            info: d[1]?.trim()
                        }
                    }) : [];
                    finalObj.customOffers = row["Custom Offers"]?.trim() !== 'NULL' ? (row["Custom Offers"]?.trim())?.split(',')?.map(x => {
                        let d = x.split('->');
                        return {
                            noOfSetItems: Number(d[0]?.trim() || 0),
                            noOfSetItemsPrice: Number(d[1]?.trim() || 0)
                        }
                    }) : [];

                    // -----------------Adding Reference Data from here-----------:

                    // Brand Data check if brand exist or not
                    let brandData = null;
                    brandData = await brandModel.findOne({ code: row["Brand"].trim(), isDeleted: false, status: true });
                    if (!brandData?._id) {
                        brandData = await brandModel.create({
                            name: row["Brand"]?.trim(),
                            code: row["Brand"]?.trim(),
                            logoUrl: row["Brand Image"]?.trim(),
                            status: true,
                            isDeleted: false
                        });
                        await brandData.save();
                    }

                    finalObj.brandId = brandData?._id;


                    // Attribute Data check if attributes exist or not:
                    let attributeIds = [];
                    for (const attribute of commaSepratedToList(row["Attributes"])?.data) {
                        let attributeData = await attributeModel.findOne({ code: attribute?.trim(), isDeleted: false, sizeCategoryIds: { $in: [sizeCategoryId] } });
                        if (!attributeData?._id) {
                            attributeData = await attributeModel.create({
                                name: attribute,
                                sizeCategoryIds: [sizeCategoryId],
                                code: removeSpecialChars(attribute),
                                isDeleted: false
                            });
                            await attributeData.save();
                        }
                        attributeIds.push(attributeData?._id);
                    }
                    finalObj.attributeIds = attributeIds;

                    // categories Data check if category exist or not:
                    let categoryIds = [];
                    for (const categoryList of commaSepratedToList(row["Categories"]?.trim())?.data) {
                        const parentChildCategoryList = categoryList.split("->")?.map(v => v.trim())?.filter(v => v.length > 0);
                        let parentId = "";
                        for (let i = 0; i < parentChildCategoryList.length; i++) {
                            if (i == 0) {  // then it will be a parent
                                let parentData = await categoryModel.findOne({ name: parentChildCategoryList[i], status: true, isDeleted: false });
                                if (!parentData?._id) {
                                    parentData = await categoryModel.create({
                                        name: parentChildCategoryList[i],
                                        status: true,
                                        isDeleted: false,
                                        slug: removeSpecialChars(parentChildCategoryList[i])
                                    });

                                    await parentData.save();
                                }

                                parentId = parentData?._id;
                            } else {
                                let childData = await categoryModel.findOne({ parentId, name: parentChildCategoryList[i] });
                                if (!childData?._id) {
                                    childData = await categoryModel.create({
                                        parentId,
                                        name: parentChildCategoryList[i],
                                        status: true,
                                        isDeleted: false,
                                        slug: removeSpecialChars(parentChildCategoryList[i])
                                    });

                                    await childData.save();
                                }
                                categoryIds.push([parentId, childData?._id])
                            }
                        }
                    }

                    finalObj.categoryIds = categoryIds;

                    // product = await ProductModel.create(finalObj);
                    // product = finalObj
                    await finalObj.save();

                    productId = finalObj?._id
                    productColorId = "";
                    // productType = finalObj.type;
                } else if (row["Row Type"] === "Product-Color-Variant") {
                    const variantType = row["Variant Type"]?.trim() === "Pack Size" ? "pack-size" : "color";
                    let colorData = await productColorModel.findOne({ colorUniqueCode: row["Unique Color Code"]?.trim(), status: true, isDeleted: false, variantType }) || new productColorModel();

                    colorData.productId = productId;
                    colorData.variantType = variantType;
                    colorData.price = Number(row["Price"]?.trim());
                    colorData.mrp = Number(row["MRP"]?.trim());
                    colorData.thumbnailPicture = row["Thumbnail Picture"]?.trim();
                    colorData.shadePicture = row["Shade Picture"]?.trim();
                    colorData.pictures = commaSepratedToList(row["Product Pictures"])?.data?.map(v => v.trim());
                    colorData.isDefault = row["Is Default Color"]?.trim() === "YES" ? true : false;
                    if (variantType === "color") {
                        // Making data for color group:
                        const colorGroup = (row["Color Group"]?.trim())?.split(",")?.map(x => {
                            const d = x.split("->");
                            return {
                                name: d[0]?.trim(),
                                image: d[1]?.trim() || ""
                            }
                        });
                        // Save color grops to color groups table:
                        let colorIds = []
                        for (const color of colorGroup) {
                            if (color.name.trim()) {
                                const colorDoc = await colorModel.findOne({ slug: removeSpecialChars(color.name), isDeleted: false }) || new colorModel();

                                colorDoc.name = color.name;
                                colorDoc.slug = removeSpecialChars(color.name);
                                colorDoc.isDeleted = false;
                                colorDoc.image = color.image;

                                await colorDoc.save();
                                colorIds.push(colorDoc?._id);
                            }
                        }
                        colorData.colorIds = colorIds;
                        colorData.code = row["Code"]?.trim();
                        colorData.colorUniqueCode = row["Unique Color Code"]?.trim();
                        colorData.color = row["Color Name"]?.trim();


                    } else {
                        colorData.packLabel = row["Pack Label"]?.trim();
                        colorData.packUniqueCode = row["Pack Unique Code"]?.trim();
                    }

                    // colorData = await productColorModel.create(finalObj);
                    await colorData.save()
                    productColorId = colorData?._id;

                } else if (row["Row Type"] === "Product-Size-Variant") {
                    let sizeVariantData = await productSizeVaraintModel.findOne({ code: removeSpecialChars(row["Unique Variant Code"]?.trim(),), isDeleted: false, status: true }) || new productSizeVaraintModel();

                    // ----------------- Direct Data ----------------
                    sizeVariantData.productId = productId;
                    sizeVariantData.productColorId = productColorId;
                    sizeVariantData.code = removeSpecialChars(row["Unique Variant Code"]?.trim());
                    sizeVariantData.inventory = Number(row["Inventory"]?.trim());
                    sizeVariantData.isDefault = row["Is Default Variant"]?.trim() === "YES" ? true : false;

                    // With or Without cup from below
                    // ------------------ Reference Data -----------------
                    let sizeData = await sizeModel.findOne({ code: row["Size Code"]?.trim(), isDeleted: false, status: true, sizeCategoryId: Types.ObjectId(sizeCategoryId), type: row["Size Type"]?.trim() === "With Cup" ? "withCup" : "withoutCup" }) || new sizeModel();
                    sizeData.code = row["Size Code"]?.trim()
                    sizeData.number = row["Size Code"]?.trim().slice(0, 2);
                    sizeData.sizeCategoryId = sizeCategoryId;
                    sizeData.status = true
                    sizeData.isDeleted = false
                    sizeData.type = row["Size Type"]?.trim() === "With Cup" ? "withCup" : "withoutCup"

                    await sizeData.save();

                    // now check if cupsize is present or not if productType is BRA:
                    let cupData = null;
                    if (sizeData?.type === "withCup") {
                        cupData = await sizeModel.findOne({ _id: Types.ObjectId(sizeData?._id), "cup.code": row["Cup Size"]?.trim(), isDeleted: false, status: true });

                        if (!cupData?._id) {
                            cupData = await sizeModel.findOne({ _id: Types.ObjectId(sizeData?._id) });
                            cupData.cup = [
                                ...cupData?.cup,
                                {
                                    name: row["Cup Size"]?.trim(),
                                    code: row["Cup Size"]?.trim(),
                                }
                            ]

                            await cupData.save();
                        }
                        sizeVariantData.cupSizeId = cupData?.cup.find(v => v.name === row["Cup Size"]?.trim())?._id
                    }


                    sizeVariantData.sizeId = sizeData?._id;


                    // sizeVariantData = await productSizeVaraintModel.create(finalObj);
                    await sizeVariantData.save();
                }
            }
        } catch (err) {
            throw err;
        }
    }

    // Product Export:
    static async exportData(fileName) {
        const response = { data: {}, status: false };
        const url = genFileUrl(fileName);

        response.data = { url }
        response.status = true
        return response;
    }

    static async changeViewIndex(data) {
        const response = { data: null, status: false };
        try {
            const docData = await ProductModel.findOne({ _id: Types.ObjectId(data._id) });
            docData.mostViewedIndex = (docData.mostViewedIndex || 0) + 1;

            await docData.save();

            response.status = true;
            response.data = docData;

        } catch (err) {
        } finally {
            return response;
        }
    }

    static async changeBestSellingIndex(data) {
        const response = { data: null, status: false };
        try {
            const docData = await ProductModel.findOne({ _id: Types.ObjectId(data._id) });
            docData.bestSellingIndex = (docData.bestSellingIndex || 0) + 1;

            await docData.save();

            response.status = true;
            response.data = docData;

        } catch (err) {
        } finally {
            return response;
        }
    }

    static async getAttributeIds(query = {}) {
        const $extra = { page: query.page, limit: query.limit, isAll: 1 };
        let response = { data: [], extra: { ...$extra }, status: false };
        const categoryData = (await categoryServices.categoryList({ _id: query.categoryIds, showWithParent: true }))?.data;
        try {
            const search = {
                _id: query._id ? Array.isArray(query._id) ? { $in: query._id?.map(v => Types.ObjectId(v)) } : Types.ObjectId(query._id) : '',
                categoryIds: categoryData
                    ? Array.isArray(categoryData)
                        ? {
                            $elemMatch: {
                                $in: categoryData.map(innerArr => innerArr?.map(v => Types.ObjectId(v)))
                            }
                        }
                        : {
                            $in: categoryData.map(v => Types.ObjectId(v))
                        }
                    : '',
                status: true,
                isDeleted: false
            };
            if (query.excludeSelf) {
                search._id = { '$ne': Types.ObjectId(query._id) };
            }
            clearSearch(search);
            let $aggregate = [
                { $match: search },
                {
                    $project: {
                        attributeIds: 1
                    }
                },
            ].filter(v => !v?.hidden).map(v => {
                delete v.hidden;
                return v;

            });
            let { data: productsList, extra: extraInfo } = await paginationAggregate(ProductModel, $aggregate, $extra);

            response.data = Array.from(new Set([...productsList?.flatMap(v => v?.attributeIds)]?.map(v => v?.toString())));
            response.extra = extraInfo;
            response.status = true;
            return response;


        } catch (err) {
            throw err;
        }
    }

}

module.exports = ProductService;
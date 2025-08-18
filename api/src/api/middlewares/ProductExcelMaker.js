
const fastcsv = require('fast-csv');
const fs = require("fs");
const path = require("path");
const { Types } = require("mongoose");
const moment = require("moment");
const Product = require('../../models/product');
const sizeCategoryModel = require('../../models/sizeCategory');
const brandModel = require('../../models/brand');
const categoryModel = require('../../models/category');
const attributeModel = require('../../models/attribute');
const ProductColorModel = require('../../models/productColor');
const ColorModels = require('../../models/color');
const ProductColorVariantModel = require('../../models/productColorSize');
const sizeModel = require('../../models/size');

function ProductExcelMaker(req, res, next) {
    let initialFields = {
        MRP: "",
        Price: "",
        Code: "",
        "Color Name": "",
        "Thumbnail Picture": "",
        "Shade Picture": "",
        "Product Pictures": "",
        "Is Default Color": "",
        "Unique Color Code": "",
        "Unique Variant Code": "",
        "Size Code": "",
        "Cup Size": "",
        "Inventory": "",
        "Is Default Variant": "",
        "Size Type": "",
        "Color Group": "",
        "Variant Type": "",
        "Pack Unique Code": "",
        "Pack Label": ""
    }
    async function getProductSizeCategory(sizeCategoryId) {
        const data = (await sizeCategoryModel.findOne({ _id: Types.ObjectId(sizeCategoryId) }))?.name;
        return data;
    }
    async function getBrandInfo(brandId) {
        const data = (await brandModel.findOne({ _id: Types.ObjectId(brandId) }));
        return {
            name: data.name,
            logo: data.logoUrl
        };
    }
    async function getCategories(categoryIds) {
        const finalList = [];
        for (const categorygrp of categoryIds) {
            const parentId = categorygrp[0];
            const childId = categorygrp[1];

            const parentName = (await categoryModel.findOne({ _id: Types.ObjectId(parentId) }))?.name
            const childName = (await categoryModel.findOne({ _id: Types.ObjectId(childId) }))?.name
            finalList.push(`${parentName} -> ${childName}`);

        }

        return finalList.join(',');
    }
    async function getAttributes(attributeIds) {
        const data = (await attributeModel.find({ _id: { $in: attributeIds.map(x => Types.ObjectId(x)) } }))?.map(x => x.name)
        return data.join(',');
    }
    function formatAdditionalInformation(additionalInfo) {
        return additionalInfo?.filter(x => x.title && x.info).map(x => `${x.title} -> ${x.info}`).join(",") || "NULL";
    }
    function formatCustomOffers(customOffer) {
        return customOffer?.filter(x => x.noOfSetItems && x.noOfSetItemsPrice).map(x => `${x.noOfSetItems} -> ${x.noOfSetItemsPrice}`).join(",") || "NULL";
    }
    async function generateColorGroups(colorIds) {
        const arr = [];
        for (const id of colorIds) {
            const d = (await ColorModels.findOne({ _id: Types.ObjectId(id) }))
            // arr.push(`${d?.name} -> ${d?.image}`);
            arr.push(d?.name + " -> " + d?.image);
        }
        return arr.join(",");
    }
    async function getSizeCode(sizeId) {
        const data = await sizeModel.findOne({ _id: Types.ObjectId(sizeId) });
        return data;
    }
    async function getSizeCode(sizeId) {
        const data = await sizeModel.findOne({ _id: Types.ObjectId(sizeId) });
        return data;
    }


    async function handleBulkExport() {
        try {

            const rawData = await Product.find({ isDeleted: false, status: true }).limit(2);
            const finalData = [];
            for (const product of rawData) {
                // First Row for Product info:
                const brandInfo = await getBrandInfo(product?.brandId)
                // these initial field are for future rows for first row they will be empty but all these columns will be initialized
                let data = {

                };
                data["Row Type"] = "Product";
                data["Product Category"] = await getProductSizeCategory(product.sizeCategoryId);
                data["Name"] = product?.name;
                data["Description"] = product?.description;
                data["Payment Methods"] = product?.paymentMethods?.join(",");
                data["Return Available"] = product?.returnAvalible;
                data["Product Code"] = product?.productCode;
                data["Meta Title"] = product?.metaTitle;
                data["Meta Description"] = product?.metaDescription;
                data["Most Viewed Index"] = product?.mostViewedIndex;
                data["New Arrival Index"] = product?.newArrivalIndex;
                data["Best Selling Index"] = product?.bestSellingIndex;
                data["GST"] = product?.mostViewedIndex;
                data["Return Days"] = product?.returnDays;
                data["Show Rating"] = product?.rating?.show ? "YES" : "NO";
                data["Average Rating"] = product?.rating?.avg;
                data["Rating Count"] = product?.rating?.count;
                data["Brand Image"] = brandInfo.logo;
                data["Brand"] = brandInfo.name;
                data["Package Weight Unit"] = product.weightUnit || "Gm";
                data["Package Weight"] = product.weight || 0;
                data["Package Length"] = product.dimensions?.len || 0;
                data["Package Width"] = product.dimensions?.width || 0;
                data["Package Height"] = product.dimensions?.height || 0;
                data["Package Dimensions Unit"] = product.dimensions?.unit || "Cm";
                data["HSN code"] = product.hsnCode;
                data["Additional Information"] = formatAdditionalInformation(product.additionalInfo);
                data["Custom Offers"] = formatCustomOffers(product.customOffers);
                data["Categories"] = await getCategories(product.categoryIds);
                data["Attributes"] = await getAttributes(product.attributeIds);
                finalData.push({ ...data, ...initialFields })

                // Row For Product-Color of current product
                const allProductColors = await ProductColorModel.find({ productId: Types.ObjectId(product?._id) });
                for (const color of allProductColors) {
                    let colorRow = {};
                    colorRow["Row Type"] = "Product-Color-Variant";

                    if (color.variantType === "pack-size") {
                        colorRow["Pack Unique Code"] = color?.packUniqueCode;
                        colorRow["Pack Label"] = color?.packLabel;
                    } else {
                        colorRow["Unique Color Code"] = color?.colorUniqueCode;
                        colorRow["Color Group"] = await generateColorGroups(color?.colorIds);
                        colorRow["Color Name"] = color?.color
                    }
                    colorRow["MRP"] = color?.mrp;
                    colorRow["Price"] = color?.price;
                    colorRow["Thumbnail Picture"] = color?.thumbnailPicture;
                    colorRow["Shade Picture"] = color?.shadePicture;
                    colorRow["Product Pictures"] = color?.pictures.join(',');
                    colorRow["Is Default Color"] = color?.isDefault ? "YES" : "NO";
                    colorRow["Variant Type"] = color?.variantType;

                    finalData.push(colorRow)


                    const allProductColorsVariants = await ProductColorVariantModel.find({ productId: Types.ObjectId(product?._id), productColorId: Types.ObjectId(color?._id) });
                    for (const colorVariant of allProductColorsVariants) {
                        const sizeInfo = await getSizeCode(colorVariant?.sizeId);
                        let colorVariantRow = {};
                        colorVariantRow["Row Type"] = "Product-Size-Variant";
                        colorVariantRow["Unique Variant Code"] = colorVariant?.code;
                        colorVariantRow["Size Code"] = sizeInfo?.code;
                        if (sizeInfo.type === "withCup") {
                            colorVariantRow["Cup Size"] = sizeInfo.cup.find(x => x._id.toString() === colorVariant.cupSizeId.toString())?.name;
                        }
                        colorVariantRow["Inventory"] = colorVariant?.inventory;
                        colorVariantRow["Size Type"] = sizeInfo.type === "withCup" ? "With Cup" : "Without Cup";
                        colorVariantRow["Is Default Variant"] = colorVariant?.isDefault ? "YES" : "NO";


                        finalData.push(colorVariantRow)
                    }
                }



            }

            // // Convert data to CSV format
            const csvStream = fastcsv.format({ headers: true });
            const fileName = Date.now() + '' + Math.random() + '.' + 'csv';
            const tempFilePath = path.join(__dirname, '..', '..', '..', 'public', fileName);
            csvStream.pipe(fs.createWriteStream(tempFilePath)); // Change the path as needed

            // Write data to CSV file
            finalData?.forEach(row => csvStream.write(row));
            csvStream.end();

            req.body.filename = fileName
            next();

        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }
    handleBulkExport();
}

module.exports = {
    ProductExcelMaker
};

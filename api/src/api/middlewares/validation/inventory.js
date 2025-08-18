const producColorSizeModel = require('../../../models/productColorSize');
const HttpStatus = require('http-status-codes');
const Logger = require('../../../utilities/Logger');
const Response = require('../../../utilities/Response');


const validations = {
    inventoryValidation: async (req, res, next) => {
        try {
            const productVariant = await producColorSizeModel.findOne({ _id: req.body.productColorSizeId, isDeleted: false, status: true });
            let maxQty = productVariant.inventory;

            if (maxQty > 0) {
                if (productVariant) {
                    if (maxQty >= (req.body.quantity ? req.body.quantity : 1)) {
                        req.body.productId = productVariant.productId;
                        req.body.productColorId = productVariant.productColorId;
                        next();
                    } else {
                        Response.fail(res, 'Currently max quantity for this product is ' + (maxQty > 20 ? 20 : maxQty), HttpStatus.StatusCodes.NOT_ACCEPTABLE);
                    }
                } else {
                    Response.fail(res, 'Product not found!!', HttpStatus.StatusCodes.NOT_FOUND);
                }
            } else {
                Response.fail(res, 'Currently this product is out of stock', HttpStatus.StatusCodes.BAD_REQUEST);
            }
        } catch (e) {
            Response.fail(res, 'Internal server error', HttpStatus.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    },
    inventoryValidationOnUpdating: async (req, res, next) => {
        try {
            if (req.body?.productColorSizeId) {
                const productVariant = await producColorSizeModel.findOne({ _id: req.body.productColorSizeId });
                let maxQty = productVariant.inventory;
                if (maxQty > 0) {
                    if (productVariant) {
                        if (maxQty >= (req.body.quantity ? req.body.quantity : 1)) {
                            next();
                        }
                        else {
                            Response.fail(res, 'Currently max quantity for this product is ' + (maxQty > 20 ? 20 : maxQty), HttpStatus.StatusCodes.NOT_ACCEPTABLE);
                        }
                    } else {
                        Response.fail(res, 'Product Not found!!', HttpStatus.StatusCodes.NOT_FOUND);
                    }
                } else {
                    Response.fail(res, 'Currently this product is out of stock', HttpStatus.StatusCodes.BAD_REQUEST);
                }
            } else {
                next();
            }


        } catch (e) {
            Logger.error('Inventory Middlewate Failed : ', e);
            Response.fail(res, 'Internal server error', HttpStatus.StatusCodes.INTERNAL_SERVER_ERROR);
        }
    }
};

module.exports = validations;

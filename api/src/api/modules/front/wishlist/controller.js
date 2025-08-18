const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');
const whishlistService = require("../../../../services/wishlist");
const productService = require("../../../../services/product");
// const productVarientService = require("../../../../services/productVariant");

class whishlistController {
    static async save(req, res) {
        try {
            const response = { message: Message.internalServerError.message, code: Message.internalServerError.code };
            const srvRes = await whishlistService.save({ ...req.body, userId: req.__cuser._id });
            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = "Wishlist updated";
                response.code = Message.dataSaved.code;
            }
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataDeletionError, err));
        }
    }
    static async listProductIds(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const srvRes = await whishlistService.listProductIds({ userId: req.__cuser._id });;
            if (srvRes.data.length) {
                response.data = srvRes.data?.map(v => v.productId);
                response.message = Message.dataFound.message;
                response.code = Message.dataFound.code;
            }

            response.extra = srvRes.extra;
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }
    static async list(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const { data: products } = await whishlistService.listProductIds({ userId: req.__cuser._id });
            const srvRes = await productService.listFront({ _id: products.map(v => v.productId.toString()) });

            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = Message.dataFound.message;
                response.code = Message.dataFound.code;
            }

            response.extra = srvRes.extra;
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }

    static async WishlistProduct(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const WishlistSrvRes = await whishlistService.list({ userId: req.__cuser._id })
            const productId = WishlistSrvRes?.data.map((val, i) => (
                val?.ProductDetails._id
            ))
            const srvRes = await productVarientService.listFront({ productId, ...req.query })

            if (srvRes.data.length) {
                response.data = srvRes.data;
                response.message = Message.dataFound.message;
                response.code = Message.dataFound.code;
            }

            response.extra = srvRes.extra;
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }

    static async delete(req, res) {
        try {
            const response = { message: Message.dataDeletionError.message, code: Message.dataDeletionError.code };
            const srvRes = await whishlistService.remove({ ...req.body, userId: req.__cuser._id });
            if (srvRes.status) {
                response.message = "Removed from wishlist";
                response.code = 200;
            }
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataDeletionError, err));
        }
    }
}

module.exports = whishlistController
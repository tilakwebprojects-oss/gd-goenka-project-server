const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');
const BannerServices = require('../../../../services/banner');


class bannerController {
    // For Banners
    static async bannerList(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const srvRes = await BannerServices.listFront({ ...req.query, forFront: true });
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

}

module.exports = bannerController
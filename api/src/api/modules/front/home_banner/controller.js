const Response = require('../../../../utilities/Response.js');
const Message = require('../../../../utilities/Message.js');
const service = require("../../../../services/home_banner");

class Controller {
    static async List(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const srvRes = await service.listFront(req?.query);
            if (srvRes.data._id) {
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

module.exports = Controller;
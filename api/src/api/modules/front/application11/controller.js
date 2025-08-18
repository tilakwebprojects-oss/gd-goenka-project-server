const applicationService = require('../../../../services/application');
const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');

class controller {

    static async listAboutUs(req, res) {
        try {
            const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
            const srvRes = await applicationService.list(req.params.type);
            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = Message.dataFound.message;
                response.code = Message.dataFound.code;
            }

            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }

}

module.exports = controller;
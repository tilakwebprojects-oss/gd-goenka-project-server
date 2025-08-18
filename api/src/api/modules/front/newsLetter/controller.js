const newsService = require('../../../../services/newsLetter');
const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');

class controller {

    static async save(req, res) {
        try {
            const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
            const srvRes = await newsService.saveFront({ ...req.body });

            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = "You have subscribed to our news letter";
                response.code = Message.dataSaved.code;
            }

            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }
}

module.exports = controller;
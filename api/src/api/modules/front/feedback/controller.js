const feedbackService = require('../../../../services/feedback');
const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');

class controller {

    static async save(req, res) {
        try {
            const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
            const srvRes = await feedbackService.saveFront({ ...req.body });

            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = Message.dataSaved.message;
                response.code = Message.dataSaved.code;
            }

            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataFetchingError, err));
        }
    }
}

module.exports = controller;
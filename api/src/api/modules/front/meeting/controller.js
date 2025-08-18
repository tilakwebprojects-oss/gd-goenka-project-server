const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');
const meetingService = require("../../../../services/meeting");

class Controller {
    static async Save(req, res) {
        try {
            const response = { message: Message.internalServerError.message, code: Message.internalServerError.code };
            const srvRes = await meetingService.save({ ...req.body });
            if (srvRes.status) {
                response.data = srvRes.data;
                response.message = "We have received your query.";
                response.code = Message.dataSaved.code;
            }
            Response.success(res, response);
        } catch (err) {
            Response.fail(res, Response.createError(Message.dataDeletionError, err));
        }
    }
}

module.exports = Controller;
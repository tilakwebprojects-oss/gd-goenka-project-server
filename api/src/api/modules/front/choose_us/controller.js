const Response = require('../../../../utilities/Response.js');
const Message = require('../../../../utilities/Message.js');
const service = require("../../../../services/choose_us.js");
const sectionHeadingService = require('../../../../services/section_heading.js');

class Controller {
    static async List(req, res) {
        try {
            const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
            const srvRes = await service.listFront(req?.query);
            const headingRes = (await sectionHeadingService.list({ type: "ABOUT SECTION" }))?.data?.[0]

            if (srvRes.data._id) {
                response.data = { items: srvRes.data, title: headingRes?.title || "", subTitle: headingRes?.subTitle || "" }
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
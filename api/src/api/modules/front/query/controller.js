const Response = require("../../../../utilities/Response");
const Message = require("../../../../utilities/Message");
const queryService = require("../../../../services/query");
const OTPHandler = require("../../../../services/msg91");

class Controller {
  static async Save(req, res) {
    try {
      const response = {
        message: Message.internalServerError.message,
        code: Message.internalServerError.code,
      };
      const srvRes = await queryService.save({ ...req.body });
      if (srvRes.status) {
        response.data = srvRes.data;
        response.message = "We have received your query.";
        response.code = Message.dataSaved.code;

        if (req.body.type === "admissions") {
          await OTPHandler.sendEmail(srvRes.data, "admissions@gdgoenkahealthcare.com");
        }
        
         if (req.body.centerName === "Gurugram") {
          await OTPHandler.sendEmail(srvRes.data, "gurgaon.haryana@gdgoenkahealthcare.com");
        }

         if (req.body.centerName === "Morta, Ghaziabad") {
          await OTPHandler.sendEmail(srvRes.data, "morta.ghaziabad@gdgoenkahealthcare.com");
        }

         if (req.body.centerName === "Nawada (Uttam Nagar)") {
          await OTPHandler.sendEmail(srvRes.data, "nawada.delhi@gdgoenkahealthcare.com");
        }

         if (req.body.centerName === "Jammu") {
          await OTPHandler.sendEmail(srvRes.data, "jammu.jk@gdgoenkahealthcare.com");
        }
        if (req.body.centerName === "Nangloi") {
          await OTPHandler.sendEmail(srvRes.data, "fp.kirari@gdgoenkahealthcare.com");
        }

      }
      Response.success(res, response);
    } catch (err) {
      Response.fail(res, Response.createError(Message.dataDeletionError, err));
    }
  }
}

module.exports = Controller;

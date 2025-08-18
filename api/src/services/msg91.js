const config = require("../config");

class OTPHandler {
  static sendOTP(otp, mobileNo) {
    const options = {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        authkey: config.msg91AuthKey,
      },
      // body: JSON.stringify({OTP: otp})
    };
    return fetch(
      `https://control.msg91.com/api/v5/otp?mobile=+91${mobileNo}&template_id=${config.msg91OTPTemplateId}&otp=${otp}`,
      options
    )
      .then((response) => response.json())
      .then((response) => response.type)
      .catch((err) => console.error(err));
  }

  static async sendEmail(variables,toEmail) {
  

  const options = {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      authkey: config.msg91AuthKey,
    },
    body: JSON.stringify({
      to: [{ email: `${toEmail}` }],
      from: { email: "info@gdgoenkahealthcare.com" },
      domain: "gdgoenkahealthcare.com", // <- must be pre-registered in MSG91
      template_id: config.msg91EmailTemplateId,
      variables: {
        VAR1: variables.name,
        VAR2: variables.qualification,
        VAR3: variables.phone,
        VAR4: variables.email,
        VAR6: variables.centerName,
        VAR5: variables.course,
        VAR8: variables.type,
        VAR7: "N/A",
        VAR9: variables.pageUrl,
      },
    }),
  };

  try {
    const res = await fetch("https://api.msg91.com/api/v5/email/send", options);
    const data = await res.json();
    console.log("MSG91 email sent:", data);
    return data;
  } catch (error) {
    console.error("MSG91 email error:", error);
    throw error;
  }
}

}

module.exports = OTPHandler;

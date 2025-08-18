const userService = require('../../../../services/user');
const userLoginService = require('../../../../services/userLogin')
const jwt = require("jsonwebtoken");
// const smsService = require('../../../../services/sms');
const Response = require('../../../../utilities/Response');
const Message = require('../../../../utilities/Message');
const { genRandomNumber, encryptData, decryptData } = require('./../../../../utilities/Helper');
const config = require('../../../../config');
const ip = require('ip');
// const cartService = require('../../../../services/cart');


class controller {

	static async sendOtp(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvResUser = await userService.sendOtp(req.body);
			if (srvResUser.status) {
				const srvResUserLogin = await userLoginService.save({
					userId: srvResUser.data?._id,
					ip: ip.address(),
					otp: {
						value: genRandomNumber(4),
						time: new Date()
					},
					phone:req.body.phone
				});
				response.data = {
					key: encryptData(srvResUserLogin.data._id.toString())
				}

				// await smsService.send('user-login-otp', { phone: req.body.phone, otp: srvResDealerLogin.data.otp.value });
				response.message = Message.otpSent.message;
				response.code = Message.otpSent.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async validateOtp(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userLoginService.details(decryptData(req.body.key));

			if (srvRes.status && srvRes.data) {
				if (srvRes.data.otp.value === req.body.otp) {
					await userLoginService.saveByKeys({ _id: decryptData(req.body.key), dateTime: new Date(), otp: {} });
					response.data = {
						token: jwt.sign(
							{
								sub: srvRes.data.userId?.toString(),
								type: "regular",
								exp: Math.floor(Date.now() / 1000) + ((config.jwt.expDuration) * 60)
							},
							config.jwt.secretKey)
					};
					response.message = Message.otpValidateLogin.message;
					response.code = Message.otpValidateLogin.code;
					if (req?.__cuser?._id) {
						try {
							// await cartService.moveGuestUserToRegularUser(req.__cuser._id, srvRes.data.userId);
							await userService.deletePermanent(req.__cuser._id);
						} catch (error) {
						}
					}
				} else {
					response.message = "OTP is wrong";
				}
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async acceptTC(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.acceptTC({ _id: req.__cuser._id });

			response.data = { isTermsAccepted: srvRes?.data?.isTermsAccepted };
			response.message = Message.TCAccepted.message;
			response.code = Message.TCAccepted.code;

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}
	static async register(req, res) {

		try {
			const response = { data: [], message: Message.noContent.message, code: Message.noContent.code, extra: {} };
			const srvRes = await userService.register({ ...req.body });

			if (srvRes.status) {
				response.data = srvRes.data;
				response.message = 'signUp successfully';
				response.code = 200;
			}

			response.extra = srvRes.extra;
			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async isTCvalidate(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.isTCvalidate({ _id: req.__cuser._id });

			response.data = { isTermsAccepted: srvRes?.data?.isTermsAccepted };
			response.message = Message.TCAccepted.message;
			response.code = Message.TCAccepted.code;

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}


	static async userData(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.userData(req.__cuser._id);
			if (srvRes.status) {
				response.data = {
					userInfo: srvRes.data,
					accessToken: req.headers.authorization.split(" ")?.[1]
				};
				response.message = Message.dataFound.message;
				response.code = Message.dataFound.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async newGuestUser(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.newGuestUser();
			if (srvRes.status) {
				response.data = {
					...srvRes.data,
				};
				response.message = Message.dataFound.message;
				response.code = Message.dataFound.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async userUpdate(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.userUpdate({ ...req.body, _id: req.__cuser._id });

			if (srvRes.status) {
				response.message = "user updated"
				response.code = Message.msgOk.code;
			}

			Response.success(res, response);

		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));

		}
	}

	static async updateTermsAcceptance(req, res) {
		try {
			const response = { data: null, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.saveDealerByKeys({ _id: req.__cuser._id, termAccepted: req.body.termAccepted });

			if (srvRes.status) {
				response.data = null;
				response.message = req.body.termAccepted ? "Terms & Condition Accepted" : "Terms & Condition Not Accepted";
				response.code = Message.msgOk.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async getTermsAcceptance(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.userData(req.__cuser._id);

			if (srvRes.status && srvRes.data) {
				response.data = {
					termAccepted: Boolean(srvRes.data?.termAccepted)
				};
				response.message = Message.dataFound.message;
				response.code = Message.dataFound.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async googleLogin(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvResUser = await userService.thirdPartyLogin({ ...req.body, signupThrough: "Google" });
			if (srvResUser.status) {
				await userLoginService.save({
					userId: srvResUser.data?._id,
					ip: ip.address(),
					otp: {
						value: genRandomNumber(4),
						time: new Date()
					}
				});

				response.data = srvResUser.data;

				response.message = Message.otpSent.message;
				response.code = Message.otpSent.code;
				if (req?.__cuser?._id && srvResUser.status) {
					try {
						// await cartService.moveGuestUserToRegularUser(req.__cuser._id, srvResUser.data.userInfo?._id);
						await userService.deletePermanent(req.__cuser._id);
					} catch (error) {
					}
				}
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async facebookLogin(req, res) {
		try {
			const response = { data: {}, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvResUser = await userService.thirdPartyLogin({ ...req.body, signupThrough: "Facebook" });
			if (srvResUser.status) {
				await userLoginService.save({
					userId: srvResUser.data?._id,
					ip: ip.address(),
					otp: {
						value: genRandomNumber(4),
						time: new Date()
					}
				});

				response.data = srvResUser.data;

				response.message = Message.otpSent.message;
				response.code = Message.otpSent.code;
				if (req?.__cuser?._id && srvResUser.status) {
					try {
						// await cartService.moveGuestUserToRegularUser(req.__cuser._id,srvResUser.data.userInfo?._id);
						await userService.deletePermanent(req.__cuser._id);
					} catch (error) {
					}
				}
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async checkPhoneVerified(req, res) {
		try {
			const response = { data: null, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };

			response.data = { verified: Boolean(req.__cuser.phone) };
			response.message = Message.msgOk.message;
			response.code = Message.msgOk.code;

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async verifyPhoneNumber(req, res) {
		try {
			const response = { data: null, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			// const srvRes = await userService.checkPhoneVerified({ ...req.body });

			const otp = genRandomNumber(4);

			response.data = { key: encryptData(req.body.phone + "@" + otp) };
			response.message = Message.otpSent.message;
			response.code = Message.otpSent.code;

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}

	static async verifyPhoneNumberOtp(req, res) {
		try {
			const response = { data: null, message: Message.badRequest.message, code: Message.badRequest.code, extra: {} };
			const srvRes = await userService.changePhoneNumber({ _id: req.__cuser._id, phone: req.body.phone });
			if (srvRes.status) {
				response.data = srvRes.data;
				response.message = "OTP verified";
				response.code = Message.msgOk.code;
			}

			Response.success(res, response);
		} catch (err) {
			Response.fail(res, Response.createError(Message.dataFetchingError, err));
		}
	}
}

module.exports = controller;
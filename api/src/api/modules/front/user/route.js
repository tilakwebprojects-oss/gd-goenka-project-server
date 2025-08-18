const { Router } = require("express");
const controller = require("./controller");
const validation = require("../../../middlewares/validation/user");
const { validateToken, validateTokenWithoutError } = require("../../../middlewares/authFront");

const router = Router({ mergeParams: true });

router.post("/send-otp", validation.frontUserLogin, validation.checkUserIsValid, controller.sendOtp);
router.post("/login-google", validateTokenWithoutError, controller.googleLogin);
router.post("/login-facebook", validateTokenWithoutError, controller.facebookLogin);
router.post("/validate-otp", validation.frontValidateOtp, validation.userOtpSession, validateTokenWithoutError, controller.validateOtp);
router.post("/register", validation.register, controller.register);
router.get('/new-guest-user', controller.newGuestUser);

router.use(validateTokenWithoutError);
router.post("/accept-terms", controller.updateTermsAcceptance);
router.get("/check-phone-verified", controller.checkPhoneVerified);
router.post("/verify-phone", validation.frontUserPhoneNumber, controller.verifyPhoneNumber);
router.post("/verify-phone-otp", validation.frontUserPhoneNumberOTPVerify, controller.verifyPhoneNumberOtp);
router.get("/accept-terms", controller.getTermsAcceptance);
router.get("/details", controller.userData);
router.all("/delete", validateToken, (req, res) => { res.send("Account deleted successfully"); });
router.post("/update-user", validateToken, validation.updateUserFront, controller.userUpdate);

router.get('/validate-token', controller.userData);


module.exports = router;
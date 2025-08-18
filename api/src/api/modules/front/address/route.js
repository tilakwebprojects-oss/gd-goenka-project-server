const { Router } = require("express");
const controller = require("./controller");
const validationAddress = require("../../../middlewares/validation/address");
const { validateToken } = require("../../../middlewares/authFront");

const router = Router({ mergeParams: true });

router.get("/list", validateToken, controller.listAddress);
router.post("/save", validateToken, validationAddress.userAddress, controller.saveAddress);
router.post("/delete", validateToken, controller.deleteAddress);

module.exports = router;
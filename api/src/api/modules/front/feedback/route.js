const { Router } = require("express");
const controller = require("./controller");
const { feedback } = require("../../../middlewares/validation/feedback");
const { validateToken } = require("../../../middlewares/authFront");

const router = Router({ mergeParams: true });

router.post("/save", validateToken, feedback, controller.save);

module.exports = router;
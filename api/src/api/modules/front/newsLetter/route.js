const { Router } = require("express");
const controller = require("./controller");
const { news } = require("../../../middlewares/validation/newsLetter");
const { validateToken } = require("../../../middlewares/authFront");

const router = Router({ mergeParams: true });

router.post("/save", news, controller.save);

module.exports = router;
const { Router } = require('express');
const controller = require('./controller');
const { applicationValidation } = require('../../../middlewares/validation/application');

const router = Router({ mergeParams: true });

router.post("/save", applicationValidation, controller.save);
router.get("/list", controller.list);
router.get('/details/:type', controller.details);

module.exports = router;
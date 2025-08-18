const { Router } = require('express');
const controller = require('./controller');
const { stateValidation } = require("../../../middlewares/validation/state")
const { validateToken, validateSuperAdmin, checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');

const router = Router({ mergeParams: true });


router.get('/list-states', controller.list);
router.get('/list-cities', controller.listCities);

module.exports = router;
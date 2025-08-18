const { Router } = require('express');
const controller = require('./controller');
const { stateValidation } = require("../../../middlewares/validation/state")
const { validateToken, validateSuperAdmin, checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');

const router = Router({ mergeParams: true });


router.get('/list',  controller.list);
router.get('/details/:_id', controller.details);
router.post('/save',  stateValidation,  controller.save);
router.post('/delete', validateToken, controller.delete);

module.exports = router;
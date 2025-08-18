const { Router } = require('express');
const controller = require('./controller');
const { validateToken, checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');
const router = Router({ mergeParams: true });


router.post('/save', validateToken, controller.Save);
router.get('/list', validateToken, controller.List);
router.get('/details/:_id', validateToken, controller.Details);
router.post('/delete', validateToken, controller.Delete);


module.exports = router
const { Router } = require('express');
const controller = require('./controller');
const { validateToken, checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');
const { blogValidation } = require("../../../middlewares/validation/blog");
const router = Router({ mergeParams: true });


router.post('/save', controller.Save);
router.get('/list', controller.List);
router.get('/details/:slug', controller.Details);
router.post('/delete',  controller.Delete);


module.exports = router
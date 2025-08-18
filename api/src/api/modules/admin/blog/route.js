const { Router } = require('express');
const controller = require('./controller');
const { validateToken, checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');
const { blogValidation } = require("../../../middlewares/validation/blog");
const router = Router({ mergeParams: true });


router.post('/save', blogValidation, validateToken, checkRightSave('add-sub-admin', 'edit-sub-admin'), controller.Save);
router.get('/list', validateToken, checkRight('list-sub-admin'), controller.List);
router.get('/details/:_id', validateToken, checkRightDetail('detail-sub-admin'), controller.Details);
router.post('/delete', validateToken, checkRightDelete('delete-sub-admin'), controller.Delete);


module.exports = router
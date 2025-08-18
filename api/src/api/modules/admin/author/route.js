
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');
const { authorValidation } = require("../../../middlewares/validation/author");


router.post('/save', authorValidation, checkRightSave('add-sub-admin', 'edit-sub-admin'), controller.authorSave);
router.get('/list', checkRight('list-sub-admin'), controller.authorList);
router.get('/details/:_id', checkRightDetail('detail-sub-admin'), controller.authorDetails);
router.post('/delete', checkRightDelete('delete-sub-admin'), controller.authorDelete);


module.exports = router
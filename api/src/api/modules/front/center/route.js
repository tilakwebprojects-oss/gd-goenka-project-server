const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
// const { checkRight, checkRightSave, checkRightDelete } = require('../../../middlewares/auth');
const { centerValidation } = require('../../../middlewares/validation/center');


router.post('/save',centerValidation,controller.Save);
router.get('/list', controller.List);
router.get('/list-form', controller.ListForm);
router.post('/delete', controller.Delete);
router.get('/details/:slug', controller.Details);


module.exports = router
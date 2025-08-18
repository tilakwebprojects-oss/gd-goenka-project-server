const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
// const { checkRight, checkRightSave, checkRightDelete } = require('../../../middlewares/auth');
const { teamValidation } = require('../../../middlewares/validation/team');


router.post('/save', teamValidation,  controller.Save);
router.get('/list',  controller.List);
router.post('/delete',  controller.Delete);


module.exports = router
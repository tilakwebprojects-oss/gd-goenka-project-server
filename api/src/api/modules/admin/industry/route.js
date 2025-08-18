const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
// const { checkRight, checkRightSave, checkRightDelete } = require('../../../middlewares/auth');
const { industryValidation } = require('../../../middlewares/validation/industry');


router.post('/save', industryValidation,  controller.Save);
router.get('/list',  controller.List);
router.post('/delete',  controller.Delete);


module.exports = router
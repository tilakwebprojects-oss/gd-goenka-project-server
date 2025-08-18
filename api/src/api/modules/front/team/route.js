const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
// const { checkRight, checkRightSave, checkRightDelete } = require('../../../middlewares/auth');
const { teamValidation } = require('../../../middlewares/validation/team');


router.get('/list',  controller.List);
router.get('/list-for-section',  controller.ListForSection);


module.exports = router
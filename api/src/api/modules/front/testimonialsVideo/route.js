const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
// const { checkRight, checkRightSave, checkRightDelete } = require('../../../middlewares/auth');
const { testimonialsValidation } = require('../../../middlewares/validation/testimonialsVideo');


router.post('/save', testimonialsValidation, controller.Save);
router.get('/list', controller.List);
router.post('/delete', controller.Delete);


module.exports = router
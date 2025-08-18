
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { courseCategoryValidation } = require("../../../middlewares/validation/course-category");


router.post('/save', courseCategoryValidation, controller.Save);
router.get('/list', controller.List);
router.get('/details/:_id', controller.Details);
router.post('/delete', controller.Delete);


module.exports = router
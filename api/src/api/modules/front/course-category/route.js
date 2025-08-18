
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { careerValidation } = require("../../../middlewares/validation/career");


router.post('/save', controller.Save);
router.get('/list',  controller.List);
router.get('/details/:_id',  controller.Details);
router.post('/delete',  controller.Delete);


module.exports = router
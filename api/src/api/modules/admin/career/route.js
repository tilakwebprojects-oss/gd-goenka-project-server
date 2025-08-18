
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { careerValidation } = require("../../../middlewares/validation/career");


router.post('/save',careerValidation, controller.careerSave);
router.get('/list',  controller.careerList);
router.get('/details/:_id',  controller.careerDetails);
router.post('/delete',  controller.careerDelete);


module.exports = router
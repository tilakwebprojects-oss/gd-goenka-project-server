
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { enqueryvalidation } = require("../../../middlewares/validation/enquery");


router.post('/save',enqueryvalidation, controller.enquirySave);
router.get('/list',  controller.enquiryList);
router.get('/details/:_id',  controller.enquiryDetails);
router.post('/delete',  controller.enquiryDelete);


module.exports = router
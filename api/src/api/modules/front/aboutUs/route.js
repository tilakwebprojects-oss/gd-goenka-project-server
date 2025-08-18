
const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');
const { authorValidation } = require("../../../middlewares/validation/author");


router.post('/save', controller.Save);
router.get('/list',  controller.List);
router.get('/details/:_id',  controller.Details);
router.post('/delete',  controller.Delete);


module.exports = router
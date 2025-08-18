const router = require('express').Router({ mergeParams: true });
const controller = require('./controller');


router.get('/list',  controller.List);
router.get('/details/:slug',controller.Details);
router.post('/delete', controller.Delete);


module.exports = router 
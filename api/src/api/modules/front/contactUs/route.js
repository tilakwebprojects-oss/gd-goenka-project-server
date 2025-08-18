const router = require('express').Router({ mergeParams: true })
const controller = require('./controller');
const { contactUsValidation } = require('../../../middlewares/validation/application');



router.get("/details/:type", controller.detailsContactus);
router.get("/list", controller.listContactus);



module.exports = router;
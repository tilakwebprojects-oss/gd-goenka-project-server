const { Router } = require('express');
const controller = require('./controller.js');
const { queryvalidation } = require("../../../middlewares/validation/query.js");
const router = Router({ mergeParams: true });


router.post('/save', queryvalidation, controller.Save);


module.exports = router
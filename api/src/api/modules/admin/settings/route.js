const { Router } = require('express');
const controller = require('./controller');
const router = Router({ mergeParams: true });
const {settingsValidation} = require('../../../middlewares/validation/settings');


router.post('/save',settingsValidation, controller.save);
router.get('/list', controller.list);
router.get('/details/:_id', controller.details);


module.exports = router
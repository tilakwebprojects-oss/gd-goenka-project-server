const { Router } = require('express');
const controller = require('./controller');

const router = Router({ mergeParams: true });

router.get('/:type?',  controller.listAboutUs);

module.exports = router;
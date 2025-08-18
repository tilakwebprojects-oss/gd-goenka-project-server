const { Router } = require('express');
const controller = require('./controller');
const { validateToken, checkRight, checkRightDelete } = require('../../../middlewares/auth');
const router = Router({ mergeParams: true });


router.get('/list', validateToken, checkRight('list-sub-admin'), controller.list);
router.post('/delete', validateToken, checkRightDelete('delete-sub-admin'), controller.delete);


module.exports = router
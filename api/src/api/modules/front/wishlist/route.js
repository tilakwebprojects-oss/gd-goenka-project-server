const { Router } = require('express');
const controller = require('./controller');
const router = Router({ mergeParams: true });


router.post('/save', controller.save);
router.get('/list', controller.list);
router.get('/list-product-ids', controller.listProductIds);
router.post('/remove', controller.delete);


module.exports = router
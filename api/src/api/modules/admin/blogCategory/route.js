const { Router } = require('express');
const controller = require('./controller');
const categoryValidation = require("../../../middlewares/validation/category");

const router = Router({ mergeParams: true });



router.get("/details/:_id", controller.categoryDetails);
router.post("/save", categoryValidation.categoryValidation, controller.categorySave);
router.get("/list", controller.categoryList);
router.get("/list-all", controller.listAllWithParentAndChild);
router.post("/delete", controller.categoryDelete);


module.exports = router;
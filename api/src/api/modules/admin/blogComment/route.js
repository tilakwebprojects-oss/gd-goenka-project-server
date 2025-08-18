const router = require("express").Router({ mergeParams: true })
const controller = require("./controller");
const { blogCommentValidation } = require("../../../middlewares/validation/blogComment");
const { checkRight, checkRightSave, checkRightDelete, checkRightDetail } = require('../../../middlewares/auth');


router.get("/list", checkRight('list-sub-admin'), controller.blogCommentList);
router.post("/save", blogCommentValidation, checkRightSave('add-sub-admin', 'edit-sub-admin'), controller.blogCommentSave);
router.post("/delete", checkRightDelete('delete-sub-admin'), controller.blogCommentDelete);
router.get("/list-by-blog/:_id", checkRightDetail('detail-sub-admin'), controller.blogCommentListByBlog);


module.exports = router;

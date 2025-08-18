const { check } = require("express-validator");
const { formValidation } = require("../others");
const bannerModel = require("../../../models/banner");

const validations = {
  bannerValidation: [
    check("rowNo")
      .notEmpty()
      .withMessage("Please enter row no")
      .custom(async (value, { req }) => {
        const data = await bannerModel.findOne({ rowNo: value })
        if(data){
        if (data._id != req.body._id) {
          throw new Error("This Row no. is already exist.");
        }
    }
      }),
    check("picture").notEmpty().withMessage("Please uploade image."),
    // check('path')
    //     .optional()
    //     .notEmpty.withMessage("Enter path here"),

    formValidation,
  ],
};

module.exports = validations;

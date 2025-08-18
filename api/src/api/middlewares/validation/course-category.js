const { check } = require("express-validator");
const { formValidation } = require("../others");

const validations = {
  courseCategoryValidation: [
    check("title").trim().notEmpty().withMessage("Please enter name"),
    check("index").trim().notEmpty().withMessage("Please enter index"),

    

    formValidation,
  ],
};

module.exports = validations;

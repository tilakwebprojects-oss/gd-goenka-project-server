const { check } = require("express-validator");
const { formValidation } = require("../others");
const model = require("../../../models/career");

const validations = {
  careerValidation: [
    check("title").trim().notEmpty().withMessage("Please enter name"),

    check("experience").notEmpty().withMessage("Please upload avatar"),

    check("roll").notEmpty().withMessage("Please Write the Roll of Job"),
    check("skill").notEmpty().withMessage("Please Write the Skills of Job"),

    formValidation,
  ],
};

module.exports = validations;

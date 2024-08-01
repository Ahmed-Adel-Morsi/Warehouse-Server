const express = require("express");
const { check, validationResult } = require("express-validator");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post(
  "/register",
  [
    check("userName")
      .notEmpty()
      .withMessage("يجب إدخال اسم المستخدم")
      .isLength({ min: 3 })
      .withMessage("يجب أن يكون اسم المستخدم على الأقل 3 أحرف")
      .isLength({ max: 50 })
      .withMessage("يجب أن يكون اسم المستخدم أقل من 50 حرف"),
    check("password")
      .notEmpty()
      .withMessage("يجب إدخال كلمة المرور")
      .isLength({ min: 5 })
      .withMessage("يجب أن تكون كلمة المرور على الأقل 5 أحرف"),
    check("rePassword")
      .notEmpty()
      .withMessage("يجب إعادة إدخال كلمة المرور")
      .custom((value, { req }) => value === req.body.password)
      .withMessage("كلمة المرور غير متطابقة"),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.json({
        success: false,
        message: "خطأ فى البيانات المدخلة",
        data: errors.array(),
      });
    }
    next();
  },
  register
);

router.post(
  "/login",
  [
    check("userName", "يجب إدخال اسم المستخدم").notEmpty(),
    check("password", "يجب إدخال كلمة المرور").notEmpty(),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.json({
        success: false,
        message: "خطأ فى البيانات المدخلة",
        data: errors.array(),
      });
    }
    next();
  },
  login
);

module.exports = router;

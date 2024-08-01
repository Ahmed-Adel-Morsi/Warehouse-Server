const express = require("express");
const { check, validationResult } = require("express-validator");
const {
  createCustomer,
  getCustomers,
  deleteCustomer,
  modifyCustomer,
} = require("../controllers/customerController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const customerValidationRules = [
  check("name", "يجب إدخال اسم العميل").notEmpty(),
  check("phoneNumber")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("يجب إدخال ارقام فقط")
    .matches(/^01[0-9]{9}$/)
    .withMessage("رقم الهاتف غير صحيح"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.json({
      success: false,
      message: "خطأ فى البيانات المدخلة",
      data: errors.array(),
    });
  }
  next();
};

router.post(
  "/",
  authMiddleware,
  customerValidationRules,
  validate,
  createCustomer
);

router.get("/", authMiddleware, getCustomers);

router.delete("/:id", authMiddleware, deleteCustomer);

router.put(
  "/:id",
  authMiddleware,
  customerValidationRules,
  validate,
  modifyCustomer
);

module.exports = router;

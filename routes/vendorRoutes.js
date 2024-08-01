const express = require("express");
const { check, validationResult } = require("express-validator");
const {
  createVendor,
  getVendors,
  deleteVendor,
  modifyVendor,
} = require("../controllers/vendorController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const vendorValidationRules = [
  check("name", "يجب إدخال اسم المورد").notEmpty(),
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

router.post("/", authMiddleware, vendorValidationRules, validate, createVendor);

router.get("/", authMiddleware, getVendors);

router.delete("/:id", authMiddleware, deleteVendor);

router.put(
  "/:id",
  authMiddleware,
  vendorValidationRules,
  validate,
  modifyVendor
);

module.exports = router;

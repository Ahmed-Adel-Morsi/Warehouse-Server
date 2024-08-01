const express = require("express");
const { check, validationResult } = require("express-validator");
const {
  createProduct,
  getProducts,
  deleteProduct,
  modifyProduct,
} = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const productValidationRules = [
  check("name", "يجب إدخال اسم الصنف").not().isEmpty(),
  check("code", "يجب إدخال الكود").not().isEmpty(),
  check("size")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("يجب إدخال ارقام فقط"),
  check("quantity")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("يجب إدخال ارقام فقط"),
  check("price")
    .optional({ checkFalsy: true })
    .isNumeric()
    .withMessage("يجب إدخال ارقام فقط"),
  check("brand", "Brand is required").exists(),
  check("countryOfOrigin", "Brand is required").exists(),
  check("location", "Color is required").exists(),
  check("color", "Color is required").exists(),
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
  productValidationRules,
  validate,
  createProduct
);

router.get("/", authMiddleware, getProducts);

router.delete("/:id", authMiddleware, deleteProduct);

router.put(
  "/:id",
  authMiddleware,
  productValidationRules,
  validate,
  modifyProduct
);

module.exports = router;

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
  check("name", "Name is required").not().isEmpty(),
  check("code", "Code is required").not().isEmpty(),
  check("brand", "Brand is required").exists(),
  check("size", "Size is required").exists(),
  check("color", "Color is required").exists(),
  check("quantity", "Quantity is required").exists(),
  check("price", "Price is required").exists(),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post("/", authMiddleware, productValidationRules, validate, createProduct);

router.get("/", authMiddleware, getProducts);

router.delete("/:id", authMiddleware, deleteProduct);

router.put("/:id", authMiddleware, productValidationRules, validate, modifyProduct);

module.exports = router;

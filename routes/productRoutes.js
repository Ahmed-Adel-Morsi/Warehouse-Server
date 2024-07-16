const express = require("express");
const { check, validationResult } = require("express-validator");
const {
  createProduct,
  getProducts,
} = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  [
    check("name", "Name is required").not().isEmpty(),
    check("code", "code is required").not().isEmpty(),
    check("brand", "brand is required").exists(),
    check("size", "size is required").exists(),
    check("color", "color is required").exists(),
    check("quantity", "quantity is required").exists(),
    check("price", "price is required").exists(),
    // check('price', 'Price must be a number').isNumeric()
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  createProduct
);

router.get("/", authMiddleware, getProducts);

module.exports = router;

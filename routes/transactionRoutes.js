const express = require("express");
const { check, validationResult } = require("express-validator");
const {
  createTransaction,
  getTransactions,
} = require("../controllers/transactionController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const transactionValidationRules = [
  check("quantity", "quantity is required").not().isEmpty(),
  check("price", "price is required").not().isEmpty(),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post(
  "/",
  authMiddleware,
  transactionValidationRules,
  validate,
  createTransaction
);

router.get("/", authMiddleware, getTransactions);

module.exports = router;

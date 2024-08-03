const express = require("express");
const {
  createProduct,
  getProducts,
  deleteProduct,
  modifyProduct,
} = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createProduct);

router.get("/", authMiddleware, getProducts);

router.delete("/:id", authMiddleware, deleteProduct);

router.put("/:id", authMiddleware, modifyProduct);

module.exports = router;

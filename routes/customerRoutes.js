const express = require("express");
const {
  createCustomer,
  getCustomers,
  deleteCustomer,
  modifyCustomer,
} = require("../controllers/customerController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createCustomer);

router.get("/", authMiddleware, getCustomers);

router.delete("/:id", authMiddleware, deleteCustomer);

router.put("/:id", authMiddleware, modifyCustomer);

module.exports = router;

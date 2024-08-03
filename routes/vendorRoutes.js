const express = require("express");
const {
  createVendor,
  getVendors,
  deleteVendor,
  modifyVendor,
} = require("../controllers/vendorController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createVendor);

router.get("/", authMiddleware, getVendors);

router.delete("/:id", authMiddleware, deleteVendor);

router.put("/:id", authMiddleware, modifyVendor);

module.exports = router;

// routes/customerRoutes.js
const express = require("express");
const router = express.Router();
const { getCustomers, getCustomerById } = require("../controllers/customerController");
const protect = require("../middleware/auth");
const admin = require("../middleware/admin");

router.get("/", protect, admin, getCustomers);
router.get("/:id", protect, admin, getCustomerById);

module.exports = router;

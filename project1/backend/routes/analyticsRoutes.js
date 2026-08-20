// routes/analyticsRoutes.js
const express = require("express");
const router = express.Router();
const { getSummary, getSales, getTopProducts } = require("../controllers/analyticsController");
const protect = require("../middleware/auth");
const admin = require("../middleware/admin");

router.get("/summary", protect, admin, getSummary);
router.get("/sales", protect, admin, getSales);
router.get("/top-products", protect, admin, getTopProducts);

module.exports = router;

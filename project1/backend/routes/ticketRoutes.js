// routes/ticketRoutes.js
const express = require("express");
const router = express.Router();
const {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  updateTicket,
  replyToTicket,
} = require("../controllers/ticketController");
const protect = require("../middleware/auth");
const admin = require("../middleware/admin");

router.post("/", protect, createTicket);
router.get("/my-tickets", protect, getMyTickets);
router.get("/", protect, admin, getAllTickets);
router.get("/:id", protect, getTicketById);
router.put("/:id", protect, admin, updateTicket);
router.post("/:id/reply", protect, replyToTicket);

module.exports = router;

// controllers/ticketController.js
// Purpose: Support ticket CRUD for both customer and admin sides.

const SupportTicket = require("../models/SupportTicket");

// POST /api/tickets (customer)
const createTicket = async (req, res, next) => {
  try {
    const { subject, message, category, priority } = req.body;
    const ticket = await SupportTicket.create({
      user: req.user._id,
      subject,
      message,
      category,
      priority,
    });
    res.status(201).json(ticket);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

// GET /api/tickets/my-tickets (customer)
const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    next(error);
  }
};

// GET /api/tickets (admin)
const getAllTickets = async (req, res, next) => {
  try {
    const { status, category, priority } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const tickets = await SupportTicket.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    next(error);
  }
};

// GET /api/tickets/:id (owner or admin)
const getTicketById = async (req, res, next) => {
  try {
    const ticket = await SupportTicket.findById(req.params.id).populate("user", "name email");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    const isOwner = ticket.user._id.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

// PUT /api/tickets/:id (admin) -- change status
const updateTicket = async (req, res, next) => {
  try {
    const { status, priority } = req.body;
    const update = {};
    if (status) update.status = status;
    if (priority) update.priority = priority;

    const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

// POST /api/tickets/:id/reply (owner or admin)
const replyToTicket = async (req, res, next) => {
  try {
    const { message } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    const isOwner = ticket.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    ticket.replies.push({
      message,
      repliedBy: req.user.role === "admin" ? "admin" : "customer",
    });

    if (req.user.role === "admin" && ticket.status === "Open") {
      ticket.status = "In Progress";
    }

    await ticket.save();
    res.status(201).json(ticket);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  updateTicket,
  replyToTicket,
};

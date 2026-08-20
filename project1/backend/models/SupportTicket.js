// models/SupportTicket.js
// Purpose: Defines a customer support ticket for the CRM ticketing system.

const mongoose = require("mongoose");

const replySchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    repliedBy: { type: String, enum: ["customer", "admin"], required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ticketSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    category: {
      type: String,
      enum: ["Order Issue", "Payment Issue", "Product Issue", "Delivery Issue", "Other"],
      required: true,
    },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    status: { type: String, enum: ["Open", "In Progress", "Resolved", "Closed"], default: "Open" },
    replies: [replySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("SupportTicket", ticketSchema);

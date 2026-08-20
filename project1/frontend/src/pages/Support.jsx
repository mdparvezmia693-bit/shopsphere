// pages/Support.jsx
// Demonstrates: Controlled Form for ticket creation, List Operations (.map)

import { useEffect, useState } from "react";
import api from "../services/api";

const Support = () => {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ subject: "", message: "", category: "Order Issue", priority: "Medium" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [replyText, setReplyText] = useState({});

  const fetchTickets = async () => {
    const { data } = await api.get("/tickets/my-tickets");
    setTickets(data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api.post("/tickets", form);
      setForm({ subject: "", message: "", category: "Order Issue", priority: "Medium" });
      setSuccess("Ticket submitted successfully!");
      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit ticket");
    }
  };

  const handleReply = async (ticketId) => {
    const message = replyText[ticketId];
    if (!message) return;
    await api.post(`/tickets/${ticketId}/reply`, { message });
    setReplyText({ ...replyText, [ticketId]: "" });
    fetchTickets();
  };

  return (
    <div className="support-page">
      <h2>Support Center</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <h3>New Ticket</h3>
        <label>Subject</label>
        <input name="subject" value={form.subject} onChange={handleChange} required />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Order Issue</option>
          <option>Payment Issue</option>
          <option>Product Issue</option>
          <option>Delivery Issue</option>
          <option>Other</option>
        </select>

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <label>Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={4} required />

        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        <button type="submit" className="btn btn-primary">Submit Ticket</button>
      </form>

      <h3>My Tickets</h3>
      {tickets.length === 0 && <p>No tickets yet.</p>}
      {tickets.map((ticket) => (
        <div key={ticket._id} className="ticket-card">
          <div className="ticket-header">
            <strong>{ticket.subject}</strong>
            <span className={`status status-${ticket.status.replace(" ", "")}`}>{ticket.status}</span>
          </div>
          <p>{ticket.category} · Priority: {ticket.priority}</p>
          <p>{ticket.message}</p>
          {ticket.replies.map((r, i) => (
            <p key={i} className={r.repliedBy === "admin" ? "reply-admin" : "reply-customer"}>
              <strong>{r.repliedBy === "admin" ? "Support" : "You"}:</strong> {r.message}
            </p>
          ))}
          <div className="reply-box">
            <input
              placeholder="Write a reply..."
              value={replyText[ticket._id] || ""}
              onChange={(e) => setReplyText({ ...replyText, [ticket._id]: e.target.value })}
            />
            <button className="btn btn-outline" onClick={() => handleReply(ticket._id)}>Reply</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Support;

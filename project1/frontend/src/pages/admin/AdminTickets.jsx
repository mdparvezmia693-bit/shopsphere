// pages/admin/AdminTickets.jsx
import { useEffect, useState } from "react";
import api from "../../services/api";

const STATUSES = ["Open", "In Progress", "Resolved", "Closed"];

const AdminTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [replyText, setReplyText] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    setLoading(true);
    const { data } = await api.get("/tickets", { params: { status: statusFilter } });
    setTickets(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (ticketId, status) => {
    await api.put(`/tickets/${ticketId}`, { status });
    fetchTickets();
  };

  const handleReply = async (ticketId) => {
    const message = replyText[ticketId];
    if (!message) return;
    await api.post(`/tickets/${ticketId}/reply`, { message });
    setReplyText({ ...replyText, [ticketId]: "" });
    fetchTickets();
  };

  return (
    <div>
      <h2>Support Tickets</h2>
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All Statuses</option>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {loading && <p>Loading...</p>}

      {tickets.map((ticket) => (
        <div key={ticket._id} className="ticket-card">
          <div className="ticket-header">
            <strong>{ticket.subject}</strong>
            <select value={ticket.status} onChange={(e) => handleStatusChange(ticket._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <p>From: {ticket.user?.name} ({ticket.user?.email})</p>
          <p>{ticket.category} · Priority: {ticket.priority}</p>
          <p>{ticket.message}</p>
          {ticket.replies.map((r, i) => (
            <p key={i} className={r.repliedBy === "admin" ? "reply-admin" : "reply-customer"}>
              <strong>{r.repliedBy === "admin" ? "You" : "Customer"}:</strong> {r.message}
            </p>
          ))}
          <div className="reply-box">
            <input
              placeholder="Reply to customer..."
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

export default AdminTickets;

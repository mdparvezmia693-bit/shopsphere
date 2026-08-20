// pages/admin/AdminDashboard.jsx
import { useEffect, useState } from "react";
import api from "../../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      const { data } = await api.get("/analytics/summary");
      setStats(data);
    };
    fetchSummary();
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  const cards = [
    { label: "Total Sales", value: `৳${stats.totalSales}` },
    { label: "Total Orders", value: stats.totalOrders },
    { label: "Total Customers", value: stats.totalCustomers },
    { label: "Total Products", value: stats.totalProducts },
    { label: "Active Users", value: stats.activeUsers },
    { label: "Low Stock Products", value: stats.lowStockProducts },
  ];

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="stats-grid">
        {cards.map((c) => (
          <div key={c.label} className="stat-card">
            <p className="stat-label">{c.label}</p>
            <p className="stat-value">{c.value}</p>
          </div>
        ))}
      </div>

      <h3>Recent Orders</h3>
      <table className="data-table">
        <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
          {stats.recentOrders.map((o) => (
            <tr key={o._id}>
              <td>{o._id.slice(-8)}</td>
              <td>{o.user?.name}</td>
              <td>৳{o.totalAmount}</td>
              <td><span className={`status status-${o.status}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Recent Customers</h3>
      <table className="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Joined</th></tr></thead>
        <tbody>
          {stats.recentCustomers.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;

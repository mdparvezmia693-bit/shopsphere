// pages/admin/Analytics.jsx
import { useEffect, useState } from "react";
import api from "../../services/api";

const Analytics = () => {
  const [summary, setSummary] = useState(null);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [summaryRes, topRes] = await Promise.all([
        api.get("/analytics/summary"),
        api.get("/analytics/top-products"),
      ]);
      setSummary(summaryRes.data);
      setTopProducts(topRes.data);
    };
    fetchData();
  }, []);

  if (!summary) return <p>Loading analytics...</p>;

  const maxStatusCount = Math.max(...Object.values(summary.statusDistribution), 1);

  return (
    <div>
      <h2>Analytics Dashboard</h2>

      <h3>Order Status Distribution</h3>
      <div className="bar-chart">
        {Object.entries(summary.statusDistribution).map(([status, count]) => (
          <div key={status} className="bar-row">
            <span className="bar-label">{status}</span>
            <div className="bar-track">
              <div
                className={`bar-fill status-${status}`}
                style={{ width: `${(count / maxStatusCount) * 100}%` }}
              />
            </div>
            <span className="bar-count">{count}</span>
          </div>
        ))}
      </div>

      <h3>Top-Selling Products</h3>
      <table className="data-table">
        <thead><tr><th>Product</th><th>Quantity Sold</th><th>Revenue</th></tr></thead>
        <tbody>
          {topProducts.length === 0 && <tr><td colSpan="3">No sales data yet.</td></tr>}
          {topProducts.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.quantitySold}</td>
              <td>৳{p.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Sales Summary</h3>
      <p>Total Sales: ৳{summary.totalSales}</p>
      <p>Total Orders: {summary.totalOrders}</p>
    </div>
  );
};

export default Analytics;

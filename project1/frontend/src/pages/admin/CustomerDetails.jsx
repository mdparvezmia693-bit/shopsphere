// pages/admin/CustomerDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

const CustomerDetails = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      const { data } = await api.get(`/customers/${id}`);
      setData(data);
    };
    fetchCustomer();
  }, [id]);

  if (!data) return <p>Loading...</p>;
  const { customer, orders, totalOrders, totalSpending } = data;

  return (
    <div>
      <h2>{customer.name}</h2>
      <div className="profile-card">
        <p><strong>Email:</strong> {customer.email}</p>
        <p><strong>Phone:</strong> {customer.phone || "N/A"}</p>
        <p><strong>Registration Date:</strong> {new Date(customer.createdAt).toLocaleDateString()}</p>
        <p><strong>Total Orders:</strong> {totalOrders}</p>
        <p><strong>Total Spending:</strong> ৳{totalSpending}</p>
      </div>

      <h3>Order History</h3>
      <table className="data-table">
        <thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id.slice(-8)}</td>
              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              <td>৳{o.totalAmount}</td>
              <td><span className={`status status-${o.status}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerDetails;

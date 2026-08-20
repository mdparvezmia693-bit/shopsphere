// pages/admin/AdminOrderDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

const AdminOrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data);
    };
    fetchOrder();
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="order-details">
      <h2>Order #{order._id.slice(-8)}</h2>
      <p>Customer: {order.user?.name} ({order.user?.email})</p>
      <p>Status: <span className={`status status-${order.status}`}>{order.status}</span></p>
      <p>Payment Method: {order.paymentMethod}</p>
      <p>Placed on: {new Date(order.createdAt).toLocaleString()}</p>

      <h3>Shipping Address</h3>
      <p>{order.shippingAddress.name}, {order.shippingAddress.phone}</p>
      <p>{order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}</p>

      <h3>Items</h3>
      <table className="data-table">
        <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th></tr></thead>
        <tbody>
          {order.items.map((item, idx) => (
            <tr key={idx}>
              <td>{item.name}</td>
              <td>৳{item.price}</td>
              <td>{item.quantity}</td>
              <td>৳{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total: ৳{order.totalAmount}</h3>
    </div>
  );
};

export default AdminOrderDetails;

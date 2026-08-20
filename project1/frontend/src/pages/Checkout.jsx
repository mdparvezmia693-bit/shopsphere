// pages/Checkout.jsx
// This page implements REQUEST-RESPONSE FLOW 2: Checkout / Create Order
// User clicks "Place Order" -> onSubmit -> validate -> POST /api/orders -> success -> redirect

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "Cash on Delivery",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // React form onSubmit event
    setError("");

    if (!form.name || !form.phone || !form.address || !form.city) {
      setError("Please fill in all required shipping fields");
      return;
    }

    setSubmitting(true);
    try {
      const cartPayload = cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      // POST /api/orders -> Express Route -> auth middleware -> orderController
      // -> orderService (validate stock, create order, reduce stock) -> MongoDB
      const { data } = await api.post("/orders", {
        cartItems: cartPayload,
        shippingAddress: {
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
        },
        paymentMethod: form.paymentMethod,
      });

      clearCart(); // Step: Cart cleared
      navigate(`/my-orders/${data._id}`); // Step: Order success page
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return <p>Your cart is empty. Add products before checking out.</p>;
  }

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>Full Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />

        <label>Shipping Address</label>
        <input name="address" value={form.address} onChange={handleChange} required />

        <label>City</label>
        <input name="city" value={form.city} onChange={handleChange} required />

        <label>Postal Code</label>
        <input name="postalCode" value={form.postalCode} onChange={handleChange} />

        <label>Payment Method</label>
        <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="Mock Online Payment">Mock Online Payment</option>
        </select>

        <h3>Total: ৳{cartTotal}</h3>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;

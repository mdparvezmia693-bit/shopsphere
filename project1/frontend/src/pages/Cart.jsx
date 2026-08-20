// pages/Cart.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="empty-state">
        <p>Your cart is empty.</p>
        <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      {cartItems.map((item) => (
        <div key={item.productId} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-item-info">
            <h4>{item.name}</h4>
            <p>৳{item.price} x {item.quantity} = ৳{item.price * item.quantity}</p>
            <div className="qty-selector">
              <button onClick={() => decreaseQuantity(item.productId)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.productId)}>+</button>
            </div>
          </div>
          <button className="btn-link" onClick={() => removeFromCart(item.productId)}>Remove</button>
        </div>
      ))}

      <div className="cart-summary">
        <h3>Total: ৳{cartTotal}</h3>
        <button className="btn-link" onClick={clearCart}>Clear Cart</button>
        <button className="btn btn-primary" onClick={() => navigate("/checkout")}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;

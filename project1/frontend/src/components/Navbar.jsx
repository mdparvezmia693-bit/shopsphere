// components/Navbar.jsx
// Purpose: Reusable navigation bar. Demonstrates Components + Events (onClick).

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">ShopSphere</Link>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        {user && user.role === "customer" && (
          <>
            <Link to="/cart">Cart ({cartCount})</Link>
            <Link to="/my-orders">My Orders</Link>
            <Link to="/support">Support</Link>
          </>
        )}
        {user && user.role === "admin" && <Link to="/admin">Admin Dashboard</Link>}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        {user && (
          <>
            <span className="user-name">Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-link">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

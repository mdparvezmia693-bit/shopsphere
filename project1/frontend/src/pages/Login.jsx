// pages/Login.jsx
// Demonstrates: Controlled Form, Events (onSubmit), State (form values, error)

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    try {
      const user = await login(email, password);
      navigate(user.role === "admin" ? "/admin" : "/products");
    } catch (err) {
      setFormError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {formError && <p className="error-text">{formError}</p>}

        <button type="submit" className="btn btn-primary">Login</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
      <p className="hint">Admin demo: admin@shopsphere.com / Admin123</p>
    </div>
  );
};

export default Login;

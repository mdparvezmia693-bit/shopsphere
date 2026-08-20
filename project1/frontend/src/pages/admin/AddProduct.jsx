// pages/admin/AddProduct.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "", description: "", price: "", category: "Electronics",
    image: "", stock: "", rating: 4,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        rating: Number(form.rating),
      });
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create product");
    }
  };

  return (
    <div>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Accessories</option>
          <option>Home</option>
          <option>Grocery</option>
        </select>

        <label>Price</label>
        <input type="number" name="price" value={form.price} onChange={handleChange} required />

        <label>Stock</label>
        <input type="number" name="stock" value={form.stock} onChange={handleChange} required />

        <label>Image URL (optional)</label>
        <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn btn-primary">Create Product</button>
      </form>
    </div>
  );
};

export default AddProduct;

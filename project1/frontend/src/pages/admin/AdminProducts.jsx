// pages/admin/AdminProducts.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await api.get("/products", { params: { limit: 100 } });
    setProducts(data.products);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <div className="page-header-row">
        <h2>Inventory / Products</h2>
        <Link to="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className={p.stock <= 5 ? "low-stock-row" : ""}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>৳{p.price}</td>
                <td>{p.stock} {p.stock <= 5 && <span className="badge-warning">Low Stock</span>}</td>
                <td>
                  <Link to={`/admin/products/${p._id}/edit`}>Edit</Link>{" | "}
                  <button className="btn-link" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminProducts;

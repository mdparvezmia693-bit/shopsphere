// pages/Products.jsx
// Purpose: Product catalog page with search, filter, sort, pagination.
// Demonstrates: State, Events, List Operations (.map), Form Control (search input).

import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["Electronics", "Fashion", "Accessories", "Home", "Grocery"];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Controlled form state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const params = { search, category, sort, page, limit: 8 };
        const { data } = await api.get("/products", { params });
        setProducts(data.products);
        setPages(data.pages);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category, sort, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Form Control: onSubmit
    setPage(1);
  };

  return (
    <div className="products-page">
      <h2>Product Catalog</h2>

      <form onSubmit={handleSearchSubmit} className="filter-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} // controlled input
        />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading && <p>Loading products...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && products.length === 0 && <p>No products found.</p>}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {pages > 1 && (
        <div className="pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={p === page ? "active" : ""}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;

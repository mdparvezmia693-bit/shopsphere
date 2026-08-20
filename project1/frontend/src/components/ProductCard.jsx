// components/ProductCard.jsx
// Purpose: Reusable card used inside ProductList. Demonstrates Components + Events.

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1); // onClick event -> updates Cart state
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="category">{product.category}</p>
      <p className="price">৳{product.price}</p>
      <p className="stock">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
      <div className="card-actions">
        <Link to={`/products/${product._id}`} className="btn btn-outline">View Details</Link>
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="btn btn-primary"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

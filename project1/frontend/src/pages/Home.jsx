// pages/Home.jsx
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-hero">
      <h1>Welcome to ShopSphere</h1>
      <p>Your one-stop shop with a smart CRM behind the scenes.</p>
      <Link to="/products" className="btn btn-primary">Browse Products</Link>
    </div>
  );
};

export default Home;

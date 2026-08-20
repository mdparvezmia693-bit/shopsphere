// layouts/MainLayout.jsx
// Purpose: Wraps customer-facing pages with Navbar + Footer.

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;

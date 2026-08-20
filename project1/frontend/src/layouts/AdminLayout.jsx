// layouts/AdminLayout.jsx
// Purpose: Wraps admin/CRM pages with Navbar + Sidebar.

import Navbar from "../components/Navbar";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-main-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;

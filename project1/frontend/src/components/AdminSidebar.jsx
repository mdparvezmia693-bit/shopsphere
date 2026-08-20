// components/AdminSidebar.jsx
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  const links = [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/customers", label: "Customers" },
    { to: "/admin/products", label: "Products" },
    { to: "/admin/orders", label: "Orders" },
    { to: "/admin/tickets", label: "Support Tickets" },
    { to: "/admin/analytics", label: "Analytics" },
  ];

  return (
    <aside className="admin-sidebar">
      <h3>CRM Panel</h3>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default AdminSidebar;

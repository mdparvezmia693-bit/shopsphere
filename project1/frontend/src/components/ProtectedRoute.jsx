// components/ProtectedRoute.jsx
// Purpose: Wraps a route and redirects if the user is not logged in, or
// doesn't have the required role. Used for /customer/* and /admin/*.

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;

  return children;
};

export default ProtectedRoute;

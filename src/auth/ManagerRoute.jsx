import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate } from "react-router-dom";

export default function ManagerRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!user || (user.role !== 'manager' && user.role !== 'admin')) {
    return <Navigate to="/" replace />;
  }
  return children;
}

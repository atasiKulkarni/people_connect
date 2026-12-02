import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../utility/hooks";

export default function ProtectedRoute() {

  const isAuthenticated = useAppSelector((s) => s.login.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
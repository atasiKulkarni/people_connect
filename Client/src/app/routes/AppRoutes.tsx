// createBrowserRouter built from routes.tsx, wrapped in Suspense

import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../../pages/Login";
import MainLayout from "../../layouts/MainLayout";
import NotFoundPage from "../../pages/NotFoundPage";
import ProtectedRoute from "./ProtectedRoute";
import RedirectHandler from "@/features/Login/componenets/RedirectHandler";
import Dashboard from "@/pages/Dashboard";
import { PATHS } from "@/constants/paths";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<RedirectHandler />} />
      <Route path={PATHS.LOGIN} element={<Login />} />
      {/* protected */}
      {/* <Route element={<ProtectedRoute />}> */} //enable it when
      authemtication is activated
      <Route path={PATHS.HOME} element={<MainLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
      {/* </Route> */}
      {/* fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

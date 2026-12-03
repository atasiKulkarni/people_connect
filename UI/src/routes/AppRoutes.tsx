import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "../pages/Login";

import MainLayout from "../layouts/MainLayout";
import NotFoundPage from "../pages/NotFoundPage";
// import RedirectHandler from "../features/Login/componenets/RedirectHandler";
// import { Employee } from "../pages/Employee";
import { Dashboard } from "../pages/Dashboard";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      {/* <Route path="/" element={<RedirectHandler />} /> */}
         <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      {/* protected */}
      {/* <Route element={<ProtectedRoute />}> */}
         {/* <Route path="/home" element={<MainLayout />}> */}
        <Route path="/home" element={<MainLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
        {/* </Route> */}
      </Route>

      {/* fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}




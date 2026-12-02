import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import { Employee } from "../features/Employee/View/Screen/Employee";
import MainLayout from "../layouts/MainLayout";
import NotFoundPage from "../pages/NotFoundPage";
import RedirectHandler from "../features/Login/componenets/RedirectHandler";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<RedirectHandler />} />
      <Route path="/login" element={<Login />} />

      {/* protected */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<MainLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="employee" element={<Employee />} />
        </Route>
      </Route>

      {/* fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}


//  <Routes>
//           <Route path="/" element={<RedirectHandler />} />
//           <Route path="/login" element={<Login />} />
  
//           <Route path="home" element={<Home />}>
//             <Route index element={<Dashboard />} />
//             <Route path="dashboard" element={<Dashboard />} />
//             <Route path="employee" element={<Employee />} />
//             <Route path="engage" element={<Engage />} />
//             <Route path="profile" element={<Profile />} />
//             <Route path="timeCard" element={<TimeCard />} />
//           </Route>
//         </Routes>



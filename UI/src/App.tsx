import "./App.css";
import { Route, Routes } from "react-router-dom";
import React from "react";
import { RedirectHandler } from "./features/Login/View/Components/RedirectHandler";
import { Dashboard } from "./features/Dashboard/View/Screens/Dashboard";
import { Home } from "./Home";
import { Engage } from "./features/Engage/View/Screen/Engage";
import { Employee } from "./features/Employee/View/Screen/Employee";
import { TimeCard } from "./features/TimeCard/View/Screen/TimeCard";
import { Profile } from "./features/Profile/View/Screen/Profile";
import Login from "./pages/Login";
function App() {
  return (
     <>
        <Routes>
          <Route path="/" element={<RedirectHandler />} />
          <Route path="/login" element={<Login />} />
  
          <Route path="home" element={<Home />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="employee" element={<Employee />} />
            <Route path="engage" element={<Engage />} />
            <Route path="profile" element={<Profile />} />
            <Route path="timeCard" element={<TimeCard />} />
          </Route>
        </Routes>
      </>
  );
}

export default App;

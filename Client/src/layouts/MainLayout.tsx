import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import AiGradient from "../common/components/AiGradient";

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-[#f6fafe]">
       <AiGradient />
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
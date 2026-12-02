import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import React from "react";
import Header from "./components/Header";

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-[#f6f8fa]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
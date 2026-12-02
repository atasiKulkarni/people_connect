import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/home/dashboard", label: "Dashboard" },
  { to: "/home/employee", label: "Employee" },
  { to: "/home/engage", label: "Engage" },
  { to: "/home/timecard", label: "Time Card" },
  { to: "/home/profile", label: "Profile" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white p-4 md:flex">
      <div className="mb-6 text-lg font-semibold">
        People<span className="text-[#3046E8]">Connect</span>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-[#3046E8] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
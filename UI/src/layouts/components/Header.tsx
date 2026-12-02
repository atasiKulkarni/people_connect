import React from "react";

export default function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <h1 className="text-base font-semibold text-slate-800">Welcome back</h1>

      <div className="flex items-center gap-4">
        {/* notifications icon, user avatar, logout button */}
      </div>
    </header>
  );
}
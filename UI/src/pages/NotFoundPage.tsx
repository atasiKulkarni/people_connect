import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f6f8fa] px-4 text-center">
      <h1 className="text-6xl font-bold text-[#3046E8]">404</h1>
      <p className="mt-4 text-xl font-semibold text-slate-900">Page not found</p>
      <p className="mt-2 text-sm text-[#5B6680]">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/home/dashboard"
        className="mt-6 rounded-xl bg-[#3046E8] px-6 py-3 text-sm font-medium text-white hover:bg-[#1f33c4]"
      >
        Go to dashboard
      </Link>
    </div>
  );
}
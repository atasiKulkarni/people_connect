import React from "react";
import BrandPanel from "../features/Login/componenets/BrandPanel";
import SignInCard from "../features/Login/componenets/SignInCard";

export default function LoginPage() {
  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex bg-[#f6f8fa] items-center justify-center px-4 sm:px-6 lg:px-12 xl:px-20 py-3">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-1 lg:h-full lg:max-h-[820px] overflow-hidden rounded-2xl shadow-0 sm:shadow-lg p-0 sm:p-6 lg:p-0 gap-3 lg:gap-0">
        <BrandPanel />
        <SignInCard />
      </div>
    </div>
  );
}

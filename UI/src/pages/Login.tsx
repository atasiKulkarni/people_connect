import React from "react";
import BrandPanel from "../features/Login/componenets/BrandPanel";
import SignInCard from "../features/Login/componenets/SignInCard";

export default function LoginPage() {
  return (
    <div className="h-screen flex bg-[#f6f8fa] items-center justify-center px-10 py-5">
      <div className="grid h-full grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-panel shadow-lg">
        <BrandPanel />
        <SignInCard />
      </div>
    </div>
  );
}

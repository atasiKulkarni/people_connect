
// import SsoButton from "./SsoButton";
import SecurityNote from "./SecurityNote";
// import { useAppDispatch, useAppSelector } from "@/redux/hooks";
// import { startSsoLogin } from "./loginSlice";
import React from "react";

export default function SignInCard() {
  // const dispatch = useAppDispatch();
  // const loading = useAppSelector((s) => s.login.loading);

  return (
    <section className="flex flex-col items-center justify-center rounded-2xl bg-white p-8 shadow-sm md:p-12">
      <div className="mb-6 rounded-full bg-slate-50 p-5 text-brand shadow">
        {/* <ShieldUser size={40} /> */}
      </div>
      <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
      <p className="mt-2 mb-8 text-center text-slate-600">
        Use your company credentials to access the employee portal
      </p>
      <div className="w-full max-w-md">
        {/* <SsoButton onClick={() => dispatch(startSsoLogin())} loading={loading} /> */}
      </div>
      <SecurityNote />
      <p className="mt-8 text-sm text-slate-600">
        Need help?{" "}
        <a href="/support" className="text-brand hover:underline">
          Contact IT Support
        </a>
      </p>
    </section>
  );
}
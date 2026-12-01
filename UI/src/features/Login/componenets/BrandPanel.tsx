// import illustration from "@/assets/login-illustration.svg";
import React from "react";
import { Image } from "../../../utility/Image";
export default function BrandPanel() {
  return (
    <section className="hidden flex-col justify-between rounded-2xl bg-transparent  md:flex">
      {/* website logo and company name */}
      <div className="flex items-center gap-4 p-10 ">
        <img
          src={Image.peopleConnectLogo}
          alt=""
          className="w-[42px] h-[42px]"
        />
        <div>
          <div className="flex">
            <p className="text-lg font-semibold text-slate-800">People</p>
            <p className="text-lg font-semibold text-[#3046E8]">Connect</p>
          </div>
          <p className="text-[#6B7280] text-xs">Work better, together</p>
        </div>
      </div>

      {/* title and description */}
      <div className="mt-3 p-10">
        <p className="text-5xl font-medium text-slate-900 font-Rubik ">
          Make every workday simpler
        </p>
        <p className=" text-[#4F5D78] mt-2 text-base font-normal font-Rubik">
          Your people, tools and updates - together in one place
        </p>
        <div className="mt-4 h-1 w-[50px] bg-brand" />
      </div>

      {/* sectrion image */}
      <img src={Image.loginIllustartion} alt="" className="w-full" />

      {/* footer */}
      <p className="text-xs text-slate-500 p-10">
        © 2026 People Connect. All rights reserved.
      </p>
    </section>
  );
}

import React from "react";
import { Image } from "../../../utility/Image";

export default function BrandPanel() {
  return (
    <section className="flex flex-col justify-between rounded-2xl lg:rounded-none lg:rounded-l-2xl bg-panel lg:h-full min-h-0">
      {/* website logo and company name */}
      <div className="flex items-center gap-4 px-10 py-6 ">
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
      <div className="px-10 py-3">
        <p className="text-4xl font-medium text-slate-900 font-Rubik ">
          Make every workday simpler
        </p>
        <p className=" text-[#4F5D78] mt-2 text-base font-normal font-Rubik">
          Your people, tools and updates - together in one place
        </p>
        <div className="mt-4 h-1 w-[50px] bg-brand" />
      </div>

      {/* section image */}
      <div className="flex-1 min-h-0 flex items-end justify-center px-4">
    <img
      src={Image.loginIllustartion}
      alt=""
      className="h-full w-full object-contain"
    />
  </div>

      {/* footer */}
      <p className="text-xs text-slate-500 px-10 pb-6">
        © 2026 People Connect. All rights reserved.
      </p>
    </section>
  );
}

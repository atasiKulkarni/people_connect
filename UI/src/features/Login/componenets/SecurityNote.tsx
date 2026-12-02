import React from "react";
import { Image } from "../../../utility/Image";

export default function SecurityNote() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center px-4 sm:px-10 justify-center text-center sm:text-left">
      <img
        src={Image.lock}
        alt="Lock Icon"
        className="w-[24px] h-[24px] object-contain"
      />
      <div>
        <p className="font-medium text-black text-base">
          Enterprise-grade protection
        </p>
        <p className="mt-1 text-sm text-[#68738A] font-normal">
          Your account and company data stay protected at every step.
        </p>
      </div>
    </div>
  );
}

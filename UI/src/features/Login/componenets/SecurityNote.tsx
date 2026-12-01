import React from "react";


export default function SecurityNote() {
  return (
    <div className="mt-10 flex max-w-sm items-start gap-3 border-t border-slate-200 pt-6">
      {/* <Lock size={18} className="mt-1 text-emerald-600" /> */}
      <div>
        <p className="font-medium text-slate-800">Your security is our priority</p>
        <p className="text-sm text-slate-500">
          We use secure authentication to protect your data and privacy.
        </p>
      </div>
    </div>
  );
}
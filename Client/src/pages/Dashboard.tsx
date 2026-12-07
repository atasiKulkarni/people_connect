import { useState, useRef, useEffect } from "react";
import { Image } from "../utility/Image";
// import { Recommendations } from "../features/Dashboard/components/Recommendations";
// import { Updates } from "../features/Dashboard/components/Updates";
import QuoteCloud from "../features/Dashboard/components/QuoteCloud";
// import { Banner } from "../features/Dashboard/components/Banner";
// import { Banner } from "../features/Dashboard/components/Banner";
// import { Events } from "./Events";

export default function Dashboard() {
  const mainContentRef = useRef<HTMLDivElement>(null);
  const [rightSectionSticky, setRightSectionSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        // Get the top of the main content area
        const topOfMainContent =
          mainContentRef.current.getBoundingClientRect().top;

        // The right section should become sticky when the top of the
        // main content reaches the top of the viewport (or a certain threshold)
        if (topOfMainContent <= 0) {
          setRightSectionSticky(true);
        } else {
          setRightSectionSticky(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="p-6">
      <div ref={mainContentRef} className="grid grid-cols-8 w-full gap-4 ">
        {/* Section 1 - Left column */}
        <div className="col-span-6">
          <div>
            {/* greetings */}

            <div className="grid grid-cols-1 lg:grid-cols-[75%_25%]">
              <div>
                <p className="text-slate-500 font-medium text-xs">
                  Tuesday, 12 Aug 2026
                </p>
                <p className="text-black font-bold text-3xl mt-1">
                  Good Morning, John!
                </p>

                <p className="text-gray-500 font-normal text-sm mt-1">
                  Here's what's happening in your workplace today.
                </p>
              </div>
              {/* quote with soft background */}
              <div className="relative isolate flex flex-col gap-6 ">
                <QuoteCloud
                  quote={"Small steps every day lead to big achievements."}
                />
              </div>
            </div>
          </div>

{/*  */}
          {/* <Banner /> */}
          {/* <Recommendations /> */}
          {/* <Updates /> */}
        </div>

        {/* Section 2 - Right column */}
        <div
          className={`col-span-2 text-black ${rightSectionSticky ? "sticky top-0 h-screen" : ""}`}
        >
          {/* Add a wrapper div to ensure the sticky behavior works correctly */}
          <div
            className={`flex flex-col h-full ${rightSectionSticky ? "overflow-y-auto" : ""}`}
          >
            <div className="rounded-lg bg-white shadow-md px-3 py-5 ">
              <p className="text-black font-[Rubik] font-medium text-base">
                Let's Get the Ball Rolling
              </p>
              <div className="flex justify-between mt-5">
                <p className="text-black font-[Rubik] font-medium text-sm">
                  18 Sept, Thrusday
                </p>
                <p className="text-black font-[Rubik] font-medium text-xl">
                  01:36:17
                </p>
              </div>
              <div className="h-1 bg-gray-200 rounded mt-4"></div>
              <div className="flex justify-between mt-5">
                <div className="flex">
                  <img src={Image.birthday} className="w-6 h-6" />
                  <p className="text-gray-500 font-[Rubik] font-medium text-sm ml-1">
                    01:36:17
                  </p>
                </div>
                <p className="text-gray-500 font-[Rubik] font-medium text-sm">
                  01:36:17
                </p>
              </div>
              <p className="text-gray-500 font-[Rubik] font-normal text-xs mt-5">
                Shift: 09:00 - 18:30
              </p>
            </div>
            <div className="rounded-lg bg-white shadow-md px-3 py-5 mt-3">
              <div className="flex justify-between">
                <p className="text-black font-[Rubik] font-medium text-base ">
                  Request
                </p>
                <div className="flex justify-center">
                  <p className="text-gray-600 font-[Rubik] font-medium text-base mr-5">
                    View All
                  </p>
                  <img src={Image.birthday} className="w-6 h-6" />
                </div>
              </div>
              <div className="grid grid-cols-8 w-full gap-4 mt-5">
                <div className="col-span-4 p-3 rounded-md bg-[#f9f2ff] h-full pt-5">
                  <img src={Image.birthday} className="w-6 h-6" />
                  <p className="text-sm font-[Rubik] text-black font-medium my-5">
                    Apply Leave
                  </p>
                </div>
                <div className="col-span-4 p-3 rounded-md bg-[#ebfafb] h-full pt-5">
                  <img src={Image.announcement} className="w-6 h-6" />
                  <p className="text-sm font-[Rubik] text-black font-medium my-5">
                    Initiate Flow
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-8 w-full gap-4 mt-3">
                <div className="col-span-4 p-3 rounded-md bg-[#fff5e9] h-full pt-5">
                  <img src={Image.birthdayWish} className="w-6 h-6" />
                  <p className="text-sm font-[Rubik] text-black font-medium my-5">
                    Request Letter
                  </p>
                </div>
                <div className="col-span-4 p-3 rounded-md bg-[#fff8e5] h-full pt-5">
                  <img src={Image.birthday} className="w-6 h-6" />
                  <p className="text-sm font-[Rubik] text-black font-medium my-5">
                    Add Goal / Key Result Area
                  </p>
                </div>
              </div>
            </div>
            {/* <Events  /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

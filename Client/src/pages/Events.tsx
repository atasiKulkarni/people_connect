// import   { useState } from "react";
// import { Leave } from "../features/Events/components/Leave";
// import { Birthday } from "../features/Events/components/Birthday";
// import { WorkAnniversary } from "../features/Events/components/WorkAnniversary";


// export const Events = () => {

//   const [activeTab, setActiveTab] = useState("Leave");

//     const eventList ={
//       birthdays: [
//         {
//           first_name: "Jane",
//           last_name: "Smith",
//           profile_picture: "/images/jane_smith.png",
//         }
//       ],
//       anniversaries: [
//         {
//           first_name: "Emily",
//           last_name: "Johnson",
//           profile_picture: "/images/emily_johnson.png",
//         }
//       ]
//     }


//     const leavesData = Array.isArray(eventList) ? eventList.map(event => event.leaves).flat() : [];
//     const birthdayData = Array.isArray(eventList) ? [] : eventList?.birthdays || [];
//     const anniversaryData = Array.isArray(eventList) ? [] : eventList?.anniversaries || [];
//   return (
//     <div className="rounded-lg bg-white shadow-md px-3 py-4 mt-3 shadow-md">
//       <p className="text-black font-[Rubik] font-medium text-base">Events</p>
//       <div className="p-2">
//         <div className="flex border-b border-gray-300">
//           <button
//             onClick={() => setActiveTab("Leave")}
//             className={`px-4 py-2 transition-colors duration-300 font-[Rubik] text-black text-sm ${
//               activeTab === "Leave"
//                 ? "border-b-2 border-[#005DAC] font-medium"
//                 : "font-normal"
//             }`}
//           >
//             Leave
//           </button>
//           <button
//             onClick={() => setActiveTab("Birthdays")}
//             className={`px-4 py-2 transition-colors duration-300 font-[Rubik] text-black text-sm ${
//               activeTab === "Birthdays"
//                 ? "border-b-2 border-[#005DAC] font-medium"
//                 : "font-normal"
//             }`}
//           >
//             Birthdays
//           </button>
//           <button
//             onClick={() => setActiveTab("Anniversaries")}
//             className={`px-4 py-2 transition-colors duration-300 font-[Rubik] text-black text-sm ${
//               activeTab === "Anniversaries"
//                 ? "border-b-2 border-[#005DAC] font-medium"
//                 : "font-normal"
//             }`}
//           >
//             Anniversaries
//           </button>
//         </div>
//         {activeTab === "Leave" ? (
//            <Leave data={leavesData} />
//         ) : activeTab === "Birthdays" ? (
//           <Birthday data={birthdayData} />
//         ) : (
//           <WorkAnniversary data={anniversaryData} />
//         )}
//       </div>
//     </div>
//   );
// };

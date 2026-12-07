// import React from "react";
// import { Image } from "../../../../utility/Image";
// import { IoNotificationsOutline, IoGridOutline } from "react-icons/io5";
// import { CiSearch } from "react-icons/ci";
// import { useMsal } from "@azure/msal-react";
// import { Sidebar } from "./Sidebar";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { IoIosLogOut } from "react-icons/io";
// import { useAppSelector } from "../../../../utility/hooks";
// import { fetchedAuthJson } from "../../../../redux/slices/authSlice";
// import { getInitials } from "../../../../utility/Initials";

// export const Navbar = () => {
//   const { instance } = useMsal();
//   const [isOpen, setIsOpen] = useState(false);
//   const [show, setShow] = useState(false);
//   const navigation = useNavigate();
//   const sidebarRef = useRef<HTMLDivElement>(null);
//   const buttonRef = useRef<HTMLButtonElement>(null);
//   const user = useAppSelector(fetchedAuthJson);

//   const toggleBar = () => {
//     setIsOpen(!isOpen);
//   };

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         sidebarRef.current &&
//         !sidebarRef.current.contains(event.target as Node) &&
//         buttonRef.current &&
//         !buttonRef.current.contains(event.target as Node)
//       ) {
//         setIsOpen(false);
//       }
//     };

//     if (isOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isOpen]);

//   const handleLogout = () => {
//     setShow(false);
//     instance.logoutPopup({
//       postLogoutRedirectUri: "/",
//       mainWindowRedirectUri: "/",
//     });
//   };

//   const handleProfile = () => {
//     setShow(false);
//     navigation("/home/profile");
//   };
//   return (
//     <div className="bg-white grid grid-cols-8 w-full items-center h-15 fixed top-0 z-50">
//       <div className="col-span-2 flex">
//         <div
//           className="text-black cursor-pointer content-center pl-5"
//           onClick={() => toggleBar()}
//         >
//           <IoGridOutline className="w-5 h-5" />
//         </div>

//         <div className="w-full h-full flex flex-col ml-10">
//           <p className="text-[#FEBE10] text-[Rubik] text-sm font-semibold absolute top-2 left-19">
//             PEOPLE
//           </p>
//           <img src={Image.connect} className="w-22 object-contain" />
//         </div>
//       </div>

//       <div className="col-span-3 text-black flex items-center bg-white/10 w-full rounded-2xl p-1 pl-2 content-center border border-gray-400">
//         <CiSearch className="w-6 h-6" color="black" />
//         <input
//           type="text"
//           placeholder="Search for Employee"
//           className="w-full ml-1 placeholder-gray-600 focus:outline-none text-xs text-white"
//         />
//       </div>

//       <div className="col-span-3 text-white flex w-full justify-end items-center pr-5">
//         {/* <ClockInOut /> */}
//         <IoNotificationsOutline className="w-6 h-6" color="gray" />

//         <div className="ml-4 cursor-pointer" onClick={() => setShow(!show)}>
//           <div className="bg-gray-100 rounded-full w-8 h-8 text-black items-center flex justify-center font-medium font-[Rubik] text-xs border border-gray-200">
//             {getInitials(`${user.name}`)}
//           </div>
//         </div>
//       </div>

//       {isOpen && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/50 z-40"
//             onClick={() => setIsOpen(false)}
//           ></div>
//           <Sidebar setIsOpen={setIsOpen} />
//         </>
//       )}
//       {show && (
//         <div
//           className="absolute right-2 top-15 border border-gray-200 shadow-lg rounded-lg  items-center justify-center p-2
//   before:content-[''] before:absolute before:-top-2 before:right-3 before:-translate-x-1/2 
//   before:border-l-[8px] before:border-l-transparent 
//   before:border-r-[8px] before:border-r-transparent 
//   before:border-b-[8px] before:border-b-white bg-white"
//         >
//           {/* profile */}
//           <div className=" flex flex-row items-center p-3 border-b border-gray-200">
//             <div className="bg-gray-200 rounded-full w-15 h-15 items-center flex justify-center text-center ">
//               <p className="text-gray-800 font-[Rubik] font-medium text-xl text-center">
//                 {getInitials(`${user.name}`)}
//               </p>
//             </div>
//             <div className=" ml-3">
//               <p className="text-black font-[Rubik] font-medium text-sm ">
//                 {user[0].name}
//               </p>
//               <p className="text-gray-500 font-[Rubik] font-normal text-sm">
//                 1004213
//               </p>

//               <div
//                 className="bg-[#005DAC] text-white font-[Rubik] font-normal text-xs text-center p-1 rounded-sm mt-2 cursor-pointer"
//                 onClick={handleProfile}
//               >
//                 View Profile
//               </div>
//             </div>
//           </div>

//           {/* logout */}

//           <div
//             className=" flex flex-row items-center py-2"
//             onClick={handleLogout}
//           >
//             <IoIosLogOut className="w-5 h-5 " color="black" />

//             <p className="font-medium font-[Rubik] text-sm text-black ml-2">
//               Logout
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

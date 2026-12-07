import { NavLink } from "react-router-dom";
import {
  sidebarSections,
  sidebarBottomItems,
  type NavItem,
} from "./sidebarConfig";
import { Image } from "../../utility/Image";

function SidebarLink({ item }: { item: NavItem }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive
            ? "bg-[#e4e9fb] text-[#0057fd]"
            : "text-slate-700 hover:bg-slate-100"
        }`
      }
    >
      {/* icon uses the text color, so it turns blue with the active link */}
      <Icon size={20} strokeWidth={1.8} color={item.gradientIcon ? "url(#ai-gradient)" : "currentColor"} />
      <span>{item.label}</span>
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col shadow-sm bg-white md:flex overflow-hidden">
     

     {/* website logo and company name */}
           <div className="flex items-center gap-3 px-3 py-6">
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

      {/* menu (scrolls if the screen is short) */}
      <nav className="flex-1 overflow-y-auto px-3 pb-3">
        {sidebarSections.map((section, i) => (
          <div key={section.title ?? i} className="mb-3">
            {section.title && (
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {section.title}
              </p>
            )}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => (
                <SidebarLink key={item.to} item={item} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-2 flex flex-col gap-0.5 border-t border-slate-200 pt-3">
          {sidebarBottomItems.map((item) => (
            <SidebarLink key={item.to} item={item} />
          ))}
        </div>
      </nav>

      {/* footer card */}
      <div className="m-3 rounded-xl bg-[#eaf0fc] p-4">
        <p className="text-sm font-medium text-slate-800">Great people</p>
        <p className="text-sm font-medium text-slate-800">build great workplaces</p>
      </div>
    </aside>
  );
}
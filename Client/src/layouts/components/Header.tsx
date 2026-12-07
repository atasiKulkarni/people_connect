import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  MessageSquareMore,
  Search,
  Sparkles,
} from "lucide-react";
// import { useAppSelector } from "../../redux/hooks";
// import { name } from '../../../node_modules/ci-info/index.d';

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "U") + (parts[1]?.[0] ?? "")).toUpperCase();
}

export default function Header() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  // const user = useAppSelector((s) => s.auth.user); // account saved by setAuth
  // const name = user?.name ?? "User";
  const name = "Alex Johnson"; // TODO: replace with the real name from your API

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    // TODO: open search results for `query`
  };

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 shadow-md bg-white px-4 sm:gap-4 sm:px-6">
      {/* search */}
      <form
        onSubmit={handleSearch}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 focus-within:border-[#3046E8] focus-within:bg-white md:max-w-md"
      >
        <Search size={18} className="shrink-0 text-slate-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anything… (policy, colleague, payslip, leave balance)"
          className="w-full min-w-0 bg-transparent text-xs text-[#6B7280] outline-none placeholder:text-slate-500"
        />
      </form>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {/* ask AI */}
        <button
          type="button"
          onClick={() => navigate("/home/ai")}
          className="hidden items-center gap-2 rounded-xl border border-[#3046E8] px-4 py-2 text-xs font-medium text-[#3046E8] hover:bg-[#eef1fb] lg:flex"
        >
          <Sparkles size={18} color={"url(#ai-gradient)"}  />
          Ask PeopleConnect AI
        </button>

        {/* notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100"
        >
          <Bell size={20} />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-medium text-white">
            3
          </span>
        </button>

        {/* messages */}
        <button
          type="button"
          aria-label="Messages"
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100"
        >
          <MessageSquareMore size={20} />
        </button>

        {/* profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3046E8] text-sm font-semibold text-white">
            {getInitials(name)}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-medium leading-tight text-slate-900">
              {name}
            </span>
            {/* TODO: show the real job title from your API */}
            <span className="block text-xs text-slate-500">Product Manager</span>
          </span>
          <ChevronDown size={16} className="hidden text-slate-500 sm:block" />
        </button>
      </div>
    </header>
  );
}
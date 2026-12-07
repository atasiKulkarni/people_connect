import { PATHS } from "@/constants/paths";
import {
  Home, User, Briefcase, CalendarDays, CheckSquare,
  Users, Network, MessagesSquare,
  Target, GraduationCap, Rocket, Trophy,
  Clock, Plane, Wallet, Receipt, FileText, ClipboardList,
  Sparkles, LayoutGrid, HelpCircle, Settings,
  type LucideIcon,
} from "lucide-react";


export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  gradientIcon?: boolean; // blue-to-purple icon, used for the AI item

}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const sidebarSections: NavSection[] = [
  {
    items: [
      { label: "Dashboard", to: PATHS.DASHBOARD, icon: Home },
      { label: "My Space", to: PATHS.PROFILE, icon: User },
      { label: "Work", to: PATHS.PROFILE, icon: Briefcase },
      { label: "Calendar", to: PATHS.PROFILE, icon: CalendarDays },
      { label: "My Tasks", to: PATHS.PROFILE, icon: CheckSquare },
    ],
  },
  {
    title: "People",
    items: [
      { label: "People Directory", to: PATHS.EMPLOYEE, icon: Users },
      { label: "Organization", to: PATHS.EMPLOYEE, icon: Network },
      { label: "Collaboration", to: PATHS.EMPLOYEE, icon: MessagesSquare },
    ],
  },
  {
    title: "Growth",
    items: [
      { label: "Goals & Performance", to: PATHS.EMPLOYEE, icon: Target },
      { label: "Learning Hub", to: PATHS.EMPLOYEE, icon: GraduationCap },
      { label: "Career & Opportunities", to: PATHS.EMPLOYEE, icon: Rocket },
      { label: "Recognition", to: PATHS.EMPLOYEE, icon: Trophy },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Time & Attendance", to: PATHS.TIMECARD, icon: Clock },
      { label: "Time Off", to: PATHS.TIMECARD, icon: Plane },
      { label: "Pay & Benefits", to: PATHS.TIMECARD, icon: Wallet },
      { label: "Expenses", to: PATHS.TIMECARD, icon: Receipt },
      { label: "Documents", to: PATHS.TIMECARD, icon: FileText },
      { label: "Policies & Guidelines", to: PATHS.TIMECARD, icon: ClipboardList },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "PeopleConnect AI", to: PATHS.TIMECARD, icon: Sparkles, gradientIcon: true  },
      { label: "All Apps", to: PATHS.TIMECARD, icon: LayoutGrid },
    ],
  },
];

export const sidebarBottomItems: NavItem[] = [
  { label: "Help & Support", to: PATHS.TIMECARD, icon: HelpCircle },
  { label: "Settings", to: PATHS.TIMECARD, icon: Settings },
];
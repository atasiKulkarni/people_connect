import {
  Home, User, Briefcase, CalendarDays, CheckSquare,
  Users, Network, MessagesSquare,
  Target, GraduationCap, Rocket, Trophy,
  Clock, Plane, Wallet, Receipt, FileText, ClipboardList,
  Sparkles, LayoutGrid, HelpCircle, Settings,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "../../utility/constants/routes";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const sidebarSections: NavSection[] = [
  {
    items: [
      { label: "Dashboard", to: ROUTES.DASHBOARD, icon: Home },
      { label: "My Space", to: ROUTES.PROFILE, icon: User },
      { label: "Work", to: ROUTES.PROFILE, icon: Briefcase },
      { label: "Calendar", to: ROUTES.PROFILE, icon: CalendarDays },
      { label: "My Tasks", to: ROUTES.PROFILE, icon: CheckSquare },
    ],
  },
  {
    title: "People",
    items: [
      { label: "People Directory", to: ROUTES.EMPLOYEE, icon: Users },
      { label: "Organization", to: ROUTES.EMPLOYEE, icon: Network },
      { label: "Collaboration", to: ROUTES.EMPLOYEE, icon: MessagesSquare },
    ],
  },
  {
    title: "Growth",
    items: [
      { label: "Goals & Performance", to: ROUTES.EMPLOYEE, icon: Target },
      { label: "Learning Hub", to: ROUTES.EMPLOYEE, icon: GraduationCap },
      { label: "Career & Opportunities", to: ROUTES.EMPLOYEE, icon: Rocket },
      { label: "Recognition", to: ROUTES.EMPLOYEE, icon: Trophy },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Time & Attendance", to: ROUTES.TIMECARD, icon: Clock },
      { label: "Time Off", to: ROUTES.TIMECARD, icon: Plane },
      { label: "Pay & Benefits", to: ROUTES.TIMECARD, icon: Wallet },
      { label: "Expenses", to: ROUTES.TIMECARD, icon: Receipt },
      { label: "Documents", to: ROUTES.TIMECARD, icon: FileText },
      { label: "Policies & Guidelines", to: ROUTES.TIMECARD, icon: ClipboardList },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "PeopleConnect AI", to: ROUTES.TIMECARD, icon: Sparkles },
      { label: "All Apps", to: ROUTES.TIMECARD, icon: LayoutGrid },
    ],
  },
];

export const sidebarBottomItems: NavItem[] = [
  { label: "Help & Support", to: ROUTES.TIMECARD, icon: HelpCircle },
  { label: "Settings", to: ROUTES.TIMECARD, icon: Settings },
];
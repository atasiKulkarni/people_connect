import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { LayoutDashboard, Users, CalendarDays, Clock, Settings, type LucideIcon } from "lucide-react";
import { PATHS } from "../../constants/paths";
import { PERMISSIONS, type Permission } from "../../constants/permissions";


export interface AppRoute {
  path: string;
  Component: LazyExoticComponent<ComponentType>;
  permission?: Permission;          // if missing, any logged-in user can open it
  menu?: { label: string; icon: LucideIcon }; // if missing, hidden from the sidebar
}

// Public routes (no login needed)
export const publicRoutes = [
  { path: PATHS.LOGIN, Component: lazy(() => import("@/pages/Login")) },
];

// Private routes (inside MainLayout, protected)
export const privateRoutes: AppRoute[] = [
  {
    path: PATHS.DASHBOARD,
    Component: lazy(() => import("@/pages/Dashboard")),
    menu: { label: "Dashboard", icon: LayoutDashboard },
  },
  // {
  //   path: PATHS.EMPLOYEE,
  //   Component: lazy(() => import("@/pages/Employee")),
  //   permission: PERMISSIONS.EMPLOYEE_VIEW,
  //   menu: { label: "Employees", icon: Users },
  // },
  // {
  //   path: PATHS.EMPLOYEE,
  //   Component: lazy(() => import("@/pages/Employee")),
  //   permission: PERMISSIONS.EMPLOYEE_VIEW,
  // },
 
];
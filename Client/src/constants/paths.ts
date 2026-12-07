// All route paths in one object, so you never hardcode strings

// utility/constants/routes.ts
export const PATHS = {
  LOGIN: "/login",
  HOME: "/home",
  DASHBOARD: "/home/dashboard",
  EMPLOYEE: "/home/employee",
  ENGAGE: "/home/engage",
  TIMECARD: "/home/timecard",
  PROFILE: "/home/profile",
  UNAUTHORIZED: "/"
} as const;
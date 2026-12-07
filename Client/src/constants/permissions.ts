export const PERMISSIONS = {
  EMPLOYEE_VIEW: "employee:view",
  LEAVE_APPROVE: "leave:approve",
  PAYROLL_VIEW: "payroll:view",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  Admin: Object.values(PERMISSIONS),
  HR: [PERMISSIONS.EMPLOYEE_VIEW, PERMISSIONS.LEAVE_APPROVE, PERMISSIONS.PAYROLL_VIEW],
  Manager: [PERMISSIONS.EMPLOYEE_VIEW, PERMISSIONS.LEAVE_APPROVE],
  Employee: [],
};
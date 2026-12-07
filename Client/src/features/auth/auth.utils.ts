import type { AccountInfo } from "@azure/msal-browser";
import { ROLE_PERMISSIONS, type Permission } from "@/constants/permissions";

export function accountToAuth(account: AccountInfo) {
  const roles = (account.idTokenClaims?.roles as string[] | undefined) ?? ["Employee"];
  const permissions = [
    ...new Set(roles.flatMap((r) => ROLE_PERMISSIONS[r] ?? [])),
  ] as Permission[];

  return {
    user: {
      id: account.localAccountId,
      name: account.name ?? "",
      email: account.username,
      roles,
    },
    permissions,
  };
}
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setAuth } from "@/features/auth/authSlice";
import { accountToAuth } from "@/features/auth/auth.utils";
import { PATHS } from "@/constants/paths";
import type { Permission } from "@/constants/permissions";

export default function ProtectedRoute({ permission }: { permission?: Permission }) {
  const { instance, accounts, inProgress } = useMsal();
  const msalAuthed = useIsAuthenticated();
  const dispatch = useAppDispatch();
  const { isAuthenticated, permissions } = useAppSelector((s) => s.auth);

  // MSAL has a session but Redux is empty (first login or page refresh): fill Redux
  useEffect(() => {
    if (msalAuthed && !isAuthenticated) {
      const account = instance.getActiveAccount() ?? accounts[0];
      if (account) dispatch(setAuth(accountToAuth(account)));
    }
  }, [msalAuthed, isAuthenticated, instance, accounts, dispatch]);

  if (inProgress !== InteractionStatus.None) return null; // or a loader
  if (!msalAuthed) return <Navigate to={PATHS.LOGIN} replace />;
  if (!isAuthenticated) return null; // one render while Redux is being filled

  if (permission && !permissions.includes(permission))
    return <Navigate to={PATHS.UNAUTHORIZED} replace />;

  return <Outlet />;
}
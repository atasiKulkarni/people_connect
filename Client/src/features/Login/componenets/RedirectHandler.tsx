import { Navigate } from "react-router-dom";
// import { useIsAuthenticated, useMsal } from "@azure/msal-react";
// import { InteractionStatus } from "@azure/msal-browser";
import { PATHS } from "@/constants/paths";

export default function RedirectHandler() {
  // const { inProgress } = useMsal();
  // const isAuthenticated = useIsAuthenticated();

  // MSAL is still processing the redirect from Microsoft
  // if (inProgress !== InteractionStatus.None) {
  //   return (
  //     <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
  //       Signing you in...
  //     </div>
  //   );
  // }

  // return <Navigate to={isAuthenticated ? PATHS.DASHBOARD : PATHS.LOGIN} replace />;
    return <Navigate to={PATHS.LOGIN} replace />;
}
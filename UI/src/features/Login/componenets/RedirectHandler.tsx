import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import {
  InteractionRequiredAuthError,
  type AccountInfo,
} from "@azure/msal-browser";
import { useAppDispatch } from "../../../redux/hooks";
import { setAuth } from "../../../redux/slices/authSlice"; // adjust to your authSlice path
import { apiRequest } from "../../../authConfig";
import { ROUTES } from "../../../utility/constants/routes";

export default function RedirectHandler() {
  const { instance } = useMsal();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const handled = useRef(false); // stops the double run in React StrictMode

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const getAccessToken = async (account: AccountInfo) => {
      try {
        const res = await instance.acquireTokenSilent({
          account,
          scopes: apiRequest.scopes,
        });
        return res.accessToken;
      } catch (err) {
        if (err instanceof InteractionRequiredAuthError) {
          const res = await instance.acquireTokenPopup({
            account,
            scopes: apiRequest.scopes,
          });
          return res.accessToken;
        }
        throw err;
      }
    };

    const run = async () => {
      try {
        const response = await instance.handleRedirectPromise();
        const account =
          response?.account ??
          instance.getActiveAccount() ??
          instance.getAllAccounts()[0];

        if (!account) {
          navigate("/login", { replace: true });
          return;
        }

        const accessToken = await getAccessToken(account);
        if (!accessToken) {
          navigate("/login", { replace: true });
          return;
        }

        dispatch(setAuth({ accessToken, user: account }));
        navigate(ROUTES.DASHBOARD, { replace: true });
      } catch {
        navigate("/login", { replace: true });
      }
    };

    run();
  }, [instance, dispatch, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
      Signing you in...
    </div>
  );
}
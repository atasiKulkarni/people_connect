import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { MsalProvider } from "@azure/msal-react";
import { EventType, type AuthenticationResult } from "@azure/msal-browser";
import App from "./App";
import { msalInstance } from "./config/msal.ts";
import { store } from "./app/store.ts";
import "./index.css";

async function bootstrap() {
  await msalInstance.initialize();

  // restore the logged-in account after a page refresh
  const accounts = msalInstance.getAllAccounts();
  if (!msalInstance.getActiveAccount() && accounts.length > 0) {
    msalInstance.setActiveAccount(accounts[0]);
  }

  // set it again after every successful login
  msalInstance.addEventCallback((event) => {
    if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
      const { account } = event.payload as AuthenticationResult;
      msalInstance.setActiveAccount(account);
    }
  });

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <BrowserRouter>
        <Provider store={store}>
          <MsalProvider instance={msalInstance}>
            <App />
          </MsalProvider>
        </Provider>
      </BrowserRouter>
    </StrictMode>
  );
}

bootstrap().catch((err) => {
  console.error("App failed to start:", err);
  document.getElementById("root")!.innerHTML =
    "<p style='padding:2rem'>Unable to start the app. Please refresh and try again.</p>";
});
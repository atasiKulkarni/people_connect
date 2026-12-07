// msalConfig, loginRequest, and the PublicClientApplication instance


import { PublicClientApplication, type Configuration, type PopupRequest } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
     clientId: import.meta.env.VITE_AZURE_CLIENT_ID,
    authority: import.meta.env.VITE_AUTHORITY,
    redirectUri: import.meta.env.VITE_REDIRECTION_URL, 
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false, // set true only if you must support older IE/Edge
  },
};

// Scopes for sign-in experience (ID token related)
export const loginRequest: PopupRequest = {
  scopes: ["openid", "profile", "email", "offline_access", "User.Read"]
};

// Replace with your BACKEND API's App ID URI
export const apiRequest = {  
  scopes: ["api://ab38f303-d51a-4898-8214-aa7905459c37/sso_login_backend"]
  };

  export const msalInstance = new PublicClientApplication(msalConfig);
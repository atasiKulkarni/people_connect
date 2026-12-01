import axios, { type AxiosInstance }  from "axios";
import { store } from "../../redux/store";
import { logout } from "../../redux/slices/authSlice";
import {jwtDecode} from "jwt-decode";

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:3000",
  headers : {
    "Content-Type":"application/json"
  }
});

// Add token 
apiClient.interceptors.request.use(
  (config) => {
    // from redux store
    const state = store.getState();
    let accessToken = state.auth.accessToken;

    // if store is empty(after refresh), get from localstorage
    if(!accessToken)
    {
      accessToken = localStorage.getItem("accessToken")
    }
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
            // Decode the token to get user info
            const decodedToken = jwtDecode(accessToken);
            console.log("Decoded Token:", decodedToken); // Contains user info like email, name, etc.
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration - If token expired (401)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired - logout and redirect to login
      store.dispatch(logout());
      localStorage.clear()
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
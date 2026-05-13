import axios, { type AxiosInstance }  from "axios";
import { store } from "../../redux/store";
import { logout } from "../../redux/slices/authSlice";
import {jwtDecode} from "jwt-decode";

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:3000",
});

// Add token to every request
apiClient.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const accessToken = state.auth.accessToken;
    console.log("accessToken-->",accessToken)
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

// Handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired - logout and redirect to login
      store.dispatch(logout());
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
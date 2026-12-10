// /src/api/axios.js
import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.westbridgevaultreserve.copupauto.top/api";
export const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN || "https://api.westbridgevaultreserve.copupauto.top";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const url = config.url || "";
  const token = url.startsWith("/admin")
    ? localStorage.getItem("adminToken")
    : url.startsWith("/user")
      ? localStorage.getItem("userToken")
      : localStorage.getItem("userToken") || localStorage.getItem("adminToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;

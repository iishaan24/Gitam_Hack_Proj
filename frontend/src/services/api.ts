import axios from "axios";

// Base Axios instance. Configure VITE_API_URL in your environment.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api/v1",
  timeout: 30_000,
});

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? window.localStorage.getItem("veritas_token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

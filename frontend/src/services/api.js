import axios from "axios";

export const AUTH_STORAGE_KEY = "student-task-manager-auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!savedSession) return config;

  try {
    const { token } = JSON.parse(savedSession);
    if (typeof token === "string" && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  return config;
});

export default api;

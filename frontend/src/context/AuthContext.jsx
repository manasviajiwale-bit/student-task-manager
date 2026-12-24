import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { AUTH_STORAGE_KEY } from "../services/api";
import { AuthContext } from "./authContext";
import { notifyError, notifySuccess } from "../utils/toast";

const emptySession = { user: null, token: null };

const readStoredSession = () => {
  const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!savedSession) return emptySession;

  try {
    const session = JSON.parse(savedSession);
    if (
      typeof session?.token === "string" &&
      session.token &&
      session.user &&
      typeof session.user.id === "string"
    ) {
      return { user: session.user, token: session.token };
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
  return emptySession;
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession);
  const navigate = useNavigate();

  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => {
        const requestUrl = error.config?.url || "";
        const isAuthenticationRequest = /\/auth\/(login|register)\/?$/.test(requestUrl);
        const hasSession = Boolean(localStorage.getItem(AUTH_STORAGE_KEY));

        if (error.response?.status === 401 && hasSession && !isAuthenticationRequest) {
          localStorage.removeItem(AUTH_STORAGE_KEY);
          setSession(emptySession);
          if (!error.config?.metadata?.toastPromise) {
            notifyError(
              "Your session expired. Please sign in again.",
              "Your session expired. Please sign in again.",
              "auth-session-expired"
            );
          }
          navigate("/login", { replace: true });
        }

        return Promise.reject(error);
      }
    );

    return () => api.interceptors.response.eject(interceptorId);
  }, [navigate]);

  const saveSession = (data) => {
    if (
      typeof data?.token !== "string" ||
      !data.token ||
      !data.user ||
      typeof data.user.id !== "string"
    ) {
      throw new Error("The authentication response was invalid.");
    }

    const nextSession = { user: data.user, token: data.token };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    return nextSession;
  };

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return saveSession(data);
  };

  const register = async (userDetails) => {
    const { data } = await api.post("/auth/register", userDetails);
    return saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setSession(emptySession);
    notifySuccess("You have been logged out.", "auth-logout");
  };

  return (
    <AuthContext.Provider
      value={{
        user: session.user,
        token: session.token,
        isAuthenticated: Boolean(session.token && session.user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

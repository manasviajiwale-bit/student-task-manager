import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import GuestRoute from "./components/common/GuestRoute";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { useTheme } from "./hooks/useTheme";

const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Tasks = lazy(() => import("./pages/Tasks/Tasks"));
const Profile = lazy(() => import("./pages/Profile/Profile"));
const Login = lazy(() => import("./pages/Login/Login"));
const Register = lazy(() => import("./pages/Register/Register"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

function App() {
  const { theme } = useTheme();

  return (
    <>
      <Suspense
        fallback={
          <div
            aria-live="polite"
            className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400"
            role="status"
          >
            Loading page...
          </div>
        }
      >
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route
                path="/completed"
                element={<Tasks initialStatusFilter="completed" pageTitle="Completed tasks" />}
              />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Route>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ToastContainer
        autoClose={3000}
        closeOnClick
        draggable
        pauseOnHover
        position="top-right"
        theme={theme}
      />
    </>
  );
}

export default App;

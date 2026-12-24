import { useCallback, useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiClock,
  FiFlag,
  FiLayers,
  FiLogOut,
  FiShield,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import StatCard from "../../components/dashboard/StatCard";
import { useAuth } from "../../hooks/useAuth";
import { getTasks } from "../../services/taskService";

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "ST";

const getErrorMessage = (error) =>
  (typeof error.response?.data?.message === "string" && error.response.data.message) ||
  "Unable to load your task statistics.";

export default function Profile() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    const result = await getTasks();
    if (!Array.isArray(result)) {
      throw new Error("The task service returned an invalid response.");
    }
    return result;
  }, []);

  useEffect(() => {
    let active = true;
    fetchTasks()
      .then((result) => {
        if (active) setTasks(result);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchTasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;
  const highPriorityCount = tasks.filter((task) => task.priority === "High").length;
  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const stats = [
    {
      label: "Total tasks",
      value: loading ? "—" : tasks.length,
      icon: FiLayers,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    {
      label: "Completed tasks",
      value: loading ? "—" : completedCount,
      icon: FiCheckCircle,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    {
      label: "Pending tasks",
      value: loading ? "—" : pendingCount,
      icon: FiClock,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
    },
    {
      label: "High priority",
      value: loading ? "—" : highPriorityCount,
      icon: FiFlag,
      color: "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const retry = async () => {
    setLoading(true);
    setError("");
    try {
      setTasks(await fetchTasks());
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            Account settings
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Your profile
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Your account details, security status, and productivity at a glance.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          onClick={handleLogout}
          type="button"
        >
          <FiLogOut aria-hidden="true" size={16} />
          Log out
        </button>
      </header>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="h-28 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500" />
        <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:px-7">
          <div
            aria-label={`${user?.name || "Student"} initials avatar`}
            className="-mt-12 flex size-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-indigo-100 text-2xl font-bold text-indigo-700 shadow-md dark:border-slate-900 dark:bg-indigo-500/20 dark:text-indigo-200"
            role="img"
          >
            {getInitials(user?.name)}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <h2 className="truncate text-xl font-bold text-slate-900 dark:text-white">
              {user?.name || "Student"}
            </h2>
            <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
              {user?.email || "No email available"}
            </p>
          </div>
          <span
            className={`mb-1 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
              isAuthenticated
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            <span className="size-2 rounded-full bg-current" />
            {isAuthenticated ? "Authenticated" : "Not authenticated"}
          </span>
        </div>
      </article>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="font-semibold text-slate-900 dark:text-white">Account information</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Name
              </dt>
              <dd className="mt-2 break-words text-sm font-semibold text-slate-900 dark:text-white">
                {user?.name || "Not available"}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Email
              </dt>
              <dd className="mt-2 break-words text-sm font-semibold text-slate-900 dark:text-white">
                {user?.email || "Not available"}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Role
              </dt>
              <dd className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">Student</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Authentication status
              </dt>
              <dd className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                {isAuthenticated ? "Active" : "Inactive"}
              </dd>
            </div>
          </dl>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <FiShield aria-hidden="true" size={19} />
            </span>
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">Security</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Session protection</p>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            <li className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-950">
              <span className="text-sm text-slate-600 dark:text-slate-300">JWT authentication</span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {isAuthenticated ? "Active" : "Inactive"}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-950">
              <span className="text-sm text-slate-600 dark:text-slate-300">Protected routes</span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                {isAuthenticated ? "Enabled" : "Inactive"}
              </span>
            </li>
          </ul>
          <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Your session is used to access pages that require authentication.
          </p>
        </article>
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Productivity</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Statistics from the shared task collection.
            </p>
          </div>
          {error && (
            <button
              className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              onClick={retry}
              type="button"
            >
              Retry
            </button>
          )}
        </div>

        {error && (
          <p
            aria-live="polite"
            className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
          >
            {error}
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">Completion rate</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {loading
                  ? "Calculating your progress..."
                  : `${completedCount} of ${tasks.length} tasks completed`}
              </p>
            </div>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">
              {loading ? "—" : `${completionRate}%`}
            </span>
          </div>
          <div
            aria-label={loading ? "Completion progress loading" : `${completionRate}% of tasks completed`}
            aria-valuemax="100"
            aria-valuemin="0"
            aria-valuenow={loading ? 0 : completionRate}
            className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
              style={{ width: `${loading ? 0 : completionRate}%` }}
            />
          </div>
        </article>
      </section>
    </section>
  );
}

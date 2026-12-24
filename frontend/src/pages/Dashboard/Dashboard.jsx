import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import {
  FiAlertTriangle,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiFlag,
  FiLayers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import QuickActions from "../../components/dashboard/QuickActions";
import StatCard from "../../components/dashboard/StatCard";
import UpcomingTasks from "../../components/dashboard/UpcomingTasks";
import TaskModal from "../../components/task/TaskModal";
import { createTask, getTasks } from "../../services/taskService";
import { getToastErrorMessage, notifyError, notifyPromise } from "../../utils/toast";

const DashboardCharts = lazy(() => import("../../components/dashboard/DashboardCharts"));

const getErrorMessage = (error) =>
  getToastErrorMessage(error, "Unable to load dashboard data.");

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [savingTask, setSavingTask] = useState(false);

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
        if (active) {
          notifyError(requestError, "Unable to load dashboard data.", "dashboard-load-error");
          setError(getErrorMessage(requestError));
        }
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

  const statCards = [
    {
      label: "Total tasks",
      value: loading ? "—" : tasks.length,
      icon: FiLayers,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    {
      label: "Completed",
      value: loading ? "—" : completedCount,
      icon: FiCheckCircle,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    },
    {
      label: "Pending",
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

  const retry = async () => {
    setLoading(true);
    setError("");
    try {
      setTasks(await fetchTasks());
    } catch (requestError) {
      notifyError(requestError, "Unable to load dashboard data.", "dashboard-load-error");
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = async (taskData) => {
    setSavingTask(true);
    try {
      const createdTask = await notifyPromise(createTask(taskData), {
        pending: "Creating task...",
        success: "Task created successfully.",
        error: "Unable to create task. Please try again.",
        toastId: "dashboard-task-create",
      });
      setTasks((currentTasks) => [createdTask, ...currentTasks]);
      setQuickAddOpen(false);
    } catch {
      // The promise toast displays the request error.
    } finally {
      setSavingTask(false);
    }
  };

  return (
    <section>
      <div className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-blue-700 px-6 py-7 text-white shadow-xl shadow-indigo-200/50 dark:shadow-none sm:px-8 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-indigo-100">Your workspace</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
              A clear view of your tasks, priorities, and progress.
            </p>
          </div>
          <Link
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 sm:self-auto"
            to="/tasks"
          >
            Manage tasks
            <FiArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>

      {error && (
        <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 sm:flex-row sm:items-center dark:border-rose-500/30 dark:bg-rose-500/10">
          <p className="flex items-center gap-2 text-sm text-rose-700 dark:text-rose-300">
            <FiAlertTriangle aria-hidden="true" />
            {error}
          </p>
          <button
            className="self-start text-sm font-semibold text-rose-700 hover:underline sm:self-auto dark:text-rose-300"
            onClick={retry}
            type="button"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      <Suspense
        fallback={
          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          </div>
        }
      >
        <DashboardCharts
          completedCount={completedCount}
          loading={loading}
          pendingCount={pendingCount}
          tasks={tasks}
        />
      </Suspense>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <QuickActions onQuickAdd={() => setQuickAddOpen(true)} />
        <UpcomingTasks tasks={tasks} />
      </div>

      {quickAddOpen && (
        <TaskModal
          isSaving={savingTask}
          onClose={() => {
            if (!savingTask) setQuickAddOpen(false);
          }}
          onSave={handleQuickAdd}
          task={null}
        />
      )}
    </section>
  );
}

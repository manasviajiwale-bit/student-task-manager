import { useCallback, useEffect, useMemo, useState } from "react";
import { FiCheckSquare, FiPlus, FiRefreshCw, FiSearch } from "react-icons/fi";
import DeleteTaskDialog from "../../components/task/DeleteTaskDialog";
import TaskCard from "../../components/task/TaskCard";
import TaskModal from "../../components/task/TaskModal";
import { createTask, deleteTask, getTasks, updateTask } from "../../services/taskService";
import {
  getToastErrorMessage,
  notifyError,
  notifyPromise,
} from "../../utils/toast";

export default function Tasks({
  initialStatusFilter = "all",
  pageTitle = "Task management",
}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [priorityFilter, setPriorityFilter] = useState("all");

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
      .catch((error) => {
        if (active) {
          const message = getToastErrorMessage(
            error,
            "Unable to load tasks. Please try again."
          );
          notifyError(error, "Unable to load tasks. Please try again.", "task-load-error");
          setLoadError(message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchTasks]);

  const loadTasks = async () => {
    setLoading(true);
    setLoadError("");
    try {
      setTasks(await fetchTasks());
    } catch (error) {
      const message = getToastErrorMessage(
        error,
        "Unable to load tasks. Please try again."
      );
      notifyError(error, "Unable to load tasks. Please try again.", "task-load-error");
      setLoadError(message);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" ? task.completed : !task.completed);
      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [priorityFilter, search, statusFilter, tasks]);

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (taskToEdit) {
        const markedCompleted = !taskToEdit.completed && formData.completed;
        const updatedTask = await notifyPromise(updateTask(taskToEdit._id, formData), {
          pending: "Updating task...",
          success: markedCompleted
            ? "Task marked completed."
            : "Task updated successfully.",
          error: "Unable to update task.",
          toastId: `task-update-${taskToEdit._id}`,
        });
        setTasks((currentTasks) =>
          currentTasks.map((task) => (task._id === updatedTask._id ? updatedTask : task))
        );
      } else {
        const createdTask = await notifyPromise(createTask(formData), {
          pending: "Creating task...",
          success: "Task created successfully.",
          error: "Unable to create task.",
          toastId: "task-create",
        });
        setTasks((currentTasks) => [createdTask, ...currentTasks]);
      }
      setTaskToEdit(null);
    } catch {
      // The promise toast displays the request error.
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!taskToDelete) return;
    setDeleting(true);
    try {
      await notifyPromise(deleteTask(taskToDelete._id), {
        pending: "Deleting task...",
        success: "Task deleted successfully.",
        error: "Unable to delete task.",
        toastId: `task-delete-${taskToDelete._id}`,
      });
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskToDelete._id)
      );
      setTaskToDelete(null);
    } catch {
      // The promise toast displays the request error.
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            Your workspace
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Organize priorities and keep every deadline in view.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
          onClick={() => setTaskToEdit(false)}
          type="button"
        >
          <FiPlus aria-hidden="true" size={18} />
          New task
        </button>
      </div>

      <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[minmax(220px,1fr)_180px_180px]">
        <label className="relative block">
          <span className="sr-only">Search tasks by title</span>
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-indigo-500/20"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search task titles..."
            type="search"
            value={search}
          />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:ring-indigo-500/20"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by priority</span>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:ring-indigo-500/20"
            onChange={(event) => setPriorityFilter(event.target.value)}
            value={priorityFilter}
          >
            <option value="all">All priorities</option>
            <option value="High">High priority</option>
            <option value="Medium">Medium priority</option>
            <option value="Low">Low priority</option>
          </select>
        </label>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}
          {tasks.length !== filteredTasks.length ? " found" : ""}
        </p>
        <button
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900"
          onClick={loadTasks}
          type="button"
        >
          <FiRefreshCw aria-hidden="true" size={15} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div
          aria-live="polite"
          className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
        >
          Loading tasks...
        </div>
      ) : loadError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-500/30 dark:bg-rose-500/10">
          <p className="text-sm text-rose-700 dark:text-rose-300">{loadError}</p>
          <button
            className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            onClick={loadTasks}
            type="button"
          >
            Try again
          </button>
        </div>
      ) : filteredTasks.length ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              onDelete={setTaskToDelete}
              onEdit={setTaskToEdit}
              task={task}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
            <FiCheckSquare aria-hidden="true" size={22} />
          </span>
          <h2 className="mt-4 font-semibold text-slate-900 dark:text-white">
            {tasks.length ? "No tasks match these filters" : "Nothing on your list yet"}
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {tasks.length
              ? "Try changing the search or filters."
              : "Create a task to get your workspace started."}
          </p>
          {!tasks.length && (
            <button
              className="mt-5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              onClick={() => setTaskToEdit(false)}
              type="button"
            >
              Create your first task
            </button>
          )}
        </div>
      )}

      {taskToEdit !== null && (
        <TaskModal
          isSaving={saving}
          onClose={() => {
            if (!saving) setTaskToEdit(null);
          }}
          onSave={handleSave}
          task={taskToEdit || null}
        />
      )}
      {taskToDelete && (
        <DeleteTaskDialog
          isDeleting={deleting}
          onCancel={() => {
            if (!deleting) setTaskToDelete(null);
          }}
          onConfirm={handleDelete}
          task={taskToDelete}
        />
      )}
    </section>
  );
}

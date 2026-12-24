import { useState } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { notifyError } from "../../utils/toast";

const priorities = ["Low", "Medium", "High"];

export default function TaskModal({ task, isSaving, onClose, onSave }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "Medium",
    dueDate: task?.dueDate ? task.dueDate.slice(0, 10) : "",
    completed: task?.completed || false,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      notifyError("Enter a task title.", "Task title is required.", "task-validation");
      return;
    }
    if (
      form.dueDate &&
      Number.isNaN(Date.parse(`${form.dueDate}T00:00:00`))
    ) {
      notifyError("Enter a valid due date.", "Invalid due date.", "task-validation");
      return;
    }
    onSave({ ...form, dueDate: form.dueDate || null });
  };

  return (
    <motion.div
      aria-labelledby="task-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      role="dialog"
    >
      <motion.section
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8"
        initial={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.18 }}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white" id="task-modal-title">
              {task ? "Edit task" : "Create a task"}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add the details you need to stay on track.
            </p>
          </div>
          <button
            aria-label="Close task form"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            disabled={isSaving}
            onClick={onClose}
            type="button"
          >
            <FiX aria-hidden="true" size={20} />
          </button>
        </div>

        <form className="space-y-4" noValidate onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="task-title">
              Title
            </label>
            <input
              autoFocus
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-indigo-500/20"
              id="task-title"
              maxLength={160}
              name="title"
              onChange={handleChange}
              required
              value={form.title}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="task-description">
              Description
            </label>
            <textarea
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-indigo-500/20"
              id="task-description"
              name="description"
              onChange={handleChange}
              rows={3}
              value={form.description}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="task-priority">
                Priority
              </label>
              <select
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-indigo-500/20"
                id="task-priority"
                name="priority"
                onChange={handleChange}
                value={form.priority}
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="task-due-date">
                Due date
              </label>
              <input
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-indigo-500/20"
                id="task-due-date"
                name="dueDate"
                onChange={handleChange}
                type="date"
                value={form.dueDate}
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
            <input
              checked={form.completed}
              className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              name="completed"
              onChange={handleChange}
              type="checkbox"
            />
            Mark as completed
          </label>

          <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
            <button
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              disabled={isSaving}
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSaving}
              type="submit"
            >
              {isSaving ? "Saving..." : task ? "Save changes" : "Create task"}
            </button>
          </div>
        </form>
      </motion.section>
    </motion.div>
  );
}

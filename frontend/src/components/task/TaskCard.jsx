import { motion } from "framer-motion";
import { FiCalendar, FiCheckCircle, FiCircle, FiEdit2, FiTrash2 } from "react-icons/fi";

const priorityClasses = {
  High: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
};

const formatDate = (date) => {
  if (!date) return "No due date";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "No due date";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
};

export default function TaskCard({ task, onDelete, onEdit }) {
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[task.priority] || priorityClasses.Medium}`}>
              {task.priority || "Medium"} priority
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                task.completed
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {task.completed ? (
                <FiCheckCircle aria-hidden="true" size={13} />
              ) : (
                <FiCircle aria-hidden="true" size={13} />
              )}
              {task.completed ? "Completed" : "Pending"}
            </span>
          </div>
          <h3 className="break-words text-base font-semibold text-slate-900 dark:text-white">
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600 dark:text-slate-400">
              {task.description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            aria-label={`Edit ${task.title}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
            onClick={() => onEdit(task)}
            type="button"
          >
            <FiEdit2 aria-hidden="true" size={17} />
          </button>
          <button
            aria-label={`Delete ${task.title}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
            onClick={() => onDelete(task)}
            type="button"
          >
            <FiTrash2 aria-hidden="true" size={17} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <FiCalendar aria-hidden="true" size={14} />
        <span>Due {formatDate(task.dueDate)}</span>
      </div>
    </motion.article>
  );
}

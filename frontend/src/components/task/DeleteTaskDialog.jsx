import { motion } from "framer-motion";
import { FiAlertTriangle } from "react-icons/fi";

export default function DeleteTaskDialog({ isDeleting, onCancel, onConfirm, task }) {
  return (
    <motion.div
      aria-labelledby="delete-task-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      animate={{ opacity: 1 }}
      initial={{ opacity: 0 }}
      role="dialog"
    >
      <motion.section
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-7"
        initial={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.18 }}
      >
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
            <FiAlertTriangle aria-hidden="true" size={21} />
          </span>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white" id="delete-task-title">
              Delete this task?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              “{task.title}” will be permanently removed from the shared task list.
            </p>
          </div>
        </div>
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            disabled={isDeleting}
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isDeleting}
            onClick={onConfirm}
            type="button"
          >
            {isDeleting ? "Deleting..." : "Delete task"}
          </button>
        </div>
      </motion.section>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function QuickActions({ onQuickAdd }) {
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 p-6 text-white shadow-lg shadow-indigo-200/50 dark:shadow-none"
      initial={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.24 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-14 size-44 rounded-full bg-white/10 blur-2xl"
      />
      <div className="relative">
        <p className="text-sm font-medium text-indigo-100">Quick actions</p>
        <h2 className="mt-1 text-lg font-bold">Make your next move</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus:outline-none focus:ring-4 focus:ring-white/30"
            onClick={onQuickAdd}
            type="button"
          >
            <FiPlus aria-hidden="true" size={17} />
            Add a task
          </button>
          <Link
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
            to="/tasks"
          >
            View all tasks
            <FiArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { Link } from "react-router-dom";

const getLocalDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const TODAY_DATE_KEY = getLocalDateKey(new Date());

const formatDate = (date) =>
  new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(
    new Date(date)
  );

export default function UpcomingTasks({ tasks }) {
  const upcoming = tasks
    .filter(
      (task) =>
        !task.completed &&
        task.dueDate &&
        task.dueDate.slice(0, 10) >= TODAY_DATE_KEY
    )
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate))
    .slice(0, 5);

  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
      initial={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.24, delay: 0.04 }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Upcoming deadlines</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Your next five due dates
          </p>
        </div>
        <Link
          aria-label="View all tasks"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
          to="/tasks"
        >
          <FiArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>

      {upcoming.length ? (
        <ul className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
          {upcoming.map((task, index) => (
            <motion.li
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              initial={{ opacity: 0, x: 6 }}
              key={task._id}
              transition={{ duration: 0.18, delay: index * 0.035 }}
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                  {task.title}
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <FiCalendar aria-hidden="true" size={12} />
                  {formatDate(task.dueDate)}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  task.priority === "High"
                    ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                    : task.priority === "Low"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                }`}
              >
                {task.priority || "Medium"}
              </span>
            </motion.li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center dark:border-slate-700 dark:bg-slate-950">
          <FiCalendar aria-hidden="true" className="mx-auto text-slate-400" size={20} />
          <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            No upcoming deadlines
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Add a due date to a pending task to see it here.
          </p>
        </div>
      )}
    </motion.article>
  );
}

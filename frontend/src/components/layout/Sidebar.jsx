import { FiCheckCircle, FiCheckSquare, FiGrid, FiUser, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", Icon: FiGrid, end: true },
  { to: "/tasks", label: "Tasks", Icon: FiCheckSquare },
  { to: "/completed", label: "Completed", Icon: FiCheckCircle },
  { to: "/profile", label: "Profile", Icon: FiUser },
];

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              Student
            </p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">Task Manager</p>
          </div>
          <button
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            onClick={onClose}
            type="button"
          >
            <FiX aria-hidden="true" size={20} />
          </button>
        </div>

        <nav aria-label="Main navigation" className="space-y-1 px-3 py-6">
          {links.map(({ to, label, Icon, end }) => (
            <NavLink
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`
              }
              end={end}
              key={to}
              onClick={onClose}
              to={to}
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-slate-200 p-5 dark:border-slate-800">
          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
            Keep your coursework organized and on track.
          </p>
        </div>
      </aside>
    </>
  );
}

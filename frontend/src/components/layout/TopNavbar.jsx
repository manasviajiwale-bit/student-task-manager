import { FiLogOut, FiMenu, FiMoon, FiSun } from "react-icons/fi";

export default function TopNavbar({
  onMenuClick,
  onLogout,
  theme,
  toggleTheme,
  user,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <FiMenu aria-hidden="true" size={20} />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Workspace</p>
          <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
            Plan your day, one task at a time
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <span className="hidden max-w-40 truncate text-sm font-medium text-slate-700 dark:text-slate-200 sm:block">
          {user?.name}
        </span>
        <button
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          onClick={toggleTheme}
          type="button"
        >
          {theme === "dark" ? (
            <FiSun aria-hidden="true" size={17} />
          ) : (
            <FiMoon aria-hidden="true" size={17} />
          )}
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          onClick={onLogout}
          type="button"
        >
          <FiLogOut aria-hidden="true" size={16} />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
}

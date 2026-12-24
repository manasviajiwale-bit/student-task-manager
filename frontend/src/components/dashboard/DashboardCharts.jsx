import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const priorityColors = {
  High: "#f43f5e",
  Medium: "#f59e0b",
  Low: "#10b981",
};

const chartTooltipStyle = {
  backgroundColor: "var(--chart-tooltip-bg)",
  border: "1px solid var(--chart-tooltip-border)",
  borderRadius: "12px",
  color: "var(--chart-tooltip-text)",
};

export default function DashboardCharts({ completedCount, loading, pendingCount, tasks }) {
  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;
  const statusData = useMemo(
    () => [
      { name: "Completed", count: completedCount, fill: "#6366f1" },
      { name: "Pending", count: pendingCount, fill: "#cbd5e1" },
    ],
    [completedCount, pendingCount]
  );
  const priorityData = useMemo(
    () =>
      ["High", "Medium", "Low"].map((priority) => ({
        name: priority,
        value: tasks.filter((task) => task.priority === priority).length,
        color: priorityColors[priority],
      })),
    [tasks]
  );

  return (
    <div className="mt-6 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">Task completion</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {loading ? "Loading progress..." : `${completionRate}% of all tasks completed`}
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            {loading ? "—" : `${completedCount} / ${tasks.length}`}
          </span>
        </div>
        <div className="mt-5 h-64 min-w-0">
          {loading ? (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              Loading chart...
            </div>
          ) : tasks.length ? (
            <ResponsiveContainer height="100%" width="100%">
              <BarChart
                accessibilityLayer
                data={statusData}
                margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--chart-grid)"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  axisLine={false}
                  dataKey="name"
                  tick={{ fill: "var(--chart-text)", fontSize: 12 }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tick={{ fill: "var(--chart-text)", fontSize: 12 }}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  cursor={{ fill: "var(--chart-cursor)" }}
                />
                <Bar dataKey="count" name="Tasks" radius={[8, 8, 0, 0]}>
                  {statusData.map((entry) => (
                    <Cell fill={entry.fill} key={entry.name} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              Create a task to see your progress here.
            </div>
          )}
        </div>
      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Priority distribution</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tasks by urgency level
          </p>
        </div>
        {loading ? (
          <div className="mt-5 flex h-64 items-center justify-center text-sm text-slate-400">
            Loading chart...
          </div>
        ) : tasks.length ? (
          <div className="mt-2 grid items-center gap-2 sm:grid-cols-[1fr_auto] xl:grid-cols-1 2xl:grid-cols-[1fr_auto]">
            <div className="h-60 min-w-0">
              <ResponsiveContainer height="100%" width="100%">
                <PieChart accessibilityLayer>
                  <Pie
                    data={priorityData}
                    dataKey="value"
                    innerRadius={62}
                    nameKey="name"
                    outerRadius={88}
                    paddingAngle={4}
                  >
                    {priorityData.map((entry) => (
                      <Cell fill={entry.color} key={entry.name} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="grid grid-cols-3 gap-3 text-sm sm:grid-cols-1 xl:grid-cols-3 2xl:grid-cols-1">
              {priorityData.map((entry) => (
                <li
                  className="flex items-center gap-2 text-slate-600 dark:text-slate-300"
                  key={entry.name}
                >
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span>{entry.name}</span>
                  <strong className="ml-auto font-semibold text-slate-900 dark:text-white">
                    {entry.value}
                  </strong>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-5 flex h-64 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            Priority counts will appear when you add tasks.
          </div>
        )}
      </article>
    </div>
  );
}

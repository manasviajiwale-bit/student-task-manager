import { motion } from "framer-motion";

export default function StatCard({ color, icon: Icon, label, value }) {
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22 }}
      whileHover={{ y: -3, transition: { duration: 0.16 } }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
        <span className={`flex size-11 items-center justify-center rounded-xl ${color}`}>
          <Icon aria-hidden="true" size={20} />
        </span>
      </div>
    </motion.article>
  );
}

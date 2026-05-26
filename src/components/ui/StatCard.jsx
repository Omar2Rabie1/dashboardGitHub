"use client";

import { motion } from "framer-motion";

export default function StatCard({ title, value, subtext, icon: Icon }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-4"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
        {Icon && <Icon size={15} className="text-slate-500" />}
      </div>
      <h3 className="text-2xl font-semibold">{value}</h3>
      {subtext ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtext}</p> : null}
    </motion.article>
  );
}

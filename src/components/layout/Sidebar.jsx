"use client";

import { BarChart3, FolderKanban, LayoutDashboard, Settings } from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: FolderKanban, label: "Repositories" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="glass-card sticky top-5 hidden h-[calc(100vh-2.5rem)] w-[250px] flex-col rounded-3xl p-5 lg:flex">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-fuchsia-500 p-2 text-white">
          <LayoutDashboard size={20} />
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">SaaS Dashboard</p>
          <h1 className="text-lg font-semibold">GitHub Insights</h1>
        </div>
      </div>

      <nav className="space-y-2">
        {NAV_ITEMS.map((item, index) => (
          <motion.button
            key={item.label}
            whileHover={{ x: 6 }}
            transition={{ delay: index * 0.03 }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 hover:bg-white/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900/70 dark:hover:text-white"
          >
            <item.icon size={16} />
            {item.label}
          </motion.button>
        ))}
      </nav>
    </aside>
  );
}

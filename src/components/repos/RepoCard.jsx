"use client";

import { GitFork, Star } from "lucide-react";
import { motion } from "framer-motion";
import { formatDate, formatNumber } from "@/utils/formatters";

export default function RepoCard({ repo, viewMode }) {
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -5 }}
      className={`glass-card rounded-2xl p-4 ${viewMode === "list" ? "flex flex-col md:flex-row md:items-center md:justify-between" : ""}`}
    >
      <div>
        <h4 className="text-lg font-semibold">{repo.name}</h4>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {repo.description || "No description available"}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{repo.language || "Unknown"}</span>
          <span className="flex items-center gap-1"><Star size={13} /> {formatNumber(repo.stargazers_count)}</span>
          <span className="flex items-center gap-1"><GitFork size={13} /> {formatNumber(repo.forks_count)}</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400 md:mt-0">Updated {formatDate(repo.updated_at)}</p>
    </motion.a>
  );
}

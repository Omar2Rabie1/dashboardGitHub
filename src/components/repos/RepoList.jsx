"use client";

import RepoCard from "@/components/repos/RepoCard";

export default function RepoList({ repos, viewMode }) {
  if (!repos.length) {
    return (
      <div className="glass-card rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
        No repositories match the current filter.
      </div>
    );
  }

  return (
    <div className={viewMode === "grid" ? "grid gap-4 md:grid-cols-2" : "space-y-4"}>
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} viewMode={viewMode} />
      ))}
    </div>
  );
}

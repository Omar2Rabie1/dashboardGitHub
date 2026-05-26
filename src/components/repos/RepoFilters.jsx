"use client";

export default function RepoFilters({
  search,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}) {
  return (
    <div className="glass-card flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center">
      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Filter repositories..."
        className="w-full rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-sm outline-none ring-blue-500/30 focus:ring-4 dark:border-slate-700 dark:bg-slate-950/65 md:max-w-xs"
      />
      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/65"
      >
        <option value="updated">Recently Updated</option>
        <option value="stars">Stars</option>
        <option value="name">Name</option>
      </select>
      <div className="ml-auto flex gap-2">
        {["grid", "list"].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => onViewModeChange(mode)}
            className={`rounded-lg px-3 py-1 text-xs font-medium ${
              viewMode === mode
                ? "bg-blue-500 text-white"
                : "bg-white/70 text-slate-600 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}

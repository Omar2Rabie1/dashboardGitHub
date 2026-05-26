"use client";

import ThemeToggle from "@/components/ui/ThemeToggle";
import SearchBar from "@/components/ui/SearchBar";

export default function Header({ query, setQuery, runSearch, recentSearches }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    runSearch(query);
  };

  return (
    <header className="glass-card rounded-3xl p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Premium GitHub User Dashboard</p>
          <h2 className="text-xl font-semibold md:text-2xl">Explore profile intelligence</h2>
        </div>
        <ThemeToggle />
      </div>

      <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />

      {recentSearches.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">Recent:</p>
          {recentSearches.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => runSearch(item)}
              className="rounded-full bg-white/70 px-3 py-1 text-xs dark:bg-slate-900/75"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

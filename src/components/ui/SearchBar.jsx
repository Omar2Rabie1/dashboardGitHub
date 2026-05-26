"use client";

import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="flex gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search any GitHub username"
          className="w-full rounded-xl border border-white/50 bg-white/75 py-2.5 pl-10 pr-3 text-sm outline-none ring-blue-500/35 placeholder:text-slate-400 focus:ring-4 dark:border-slate-700 dark:bg-slate-950/60"
        />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-400/35 hover:brightness-110"
      >
        Search
      </button>
    </form>
  );
}

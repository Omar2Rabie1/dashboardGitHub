"use client";

export default function ChartCard({ title, children }) {
  return (
    <section className="glass-card rounded-2xl p-4">
      <h4 className="mb-3 text-sm font-semibold text-slate-500 dark:text-slate-300">{title}</h4>
      <div className="h-[280px]">{children}</div>
    </section>
  );
}

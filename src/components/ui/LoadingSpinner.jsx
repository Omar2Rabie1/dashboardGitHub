export default function LoadingSpinner() {
  return (
    <div className="glass-card rounded-2xl p-10">
      <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-500/35 border-t-blue-600" />
      <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">Loading dashboard...</p>
    </div>
  );
}

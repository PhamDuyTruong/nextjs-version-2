export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 h-9 w-64 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700"
          />
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />
    </div>
  )
}

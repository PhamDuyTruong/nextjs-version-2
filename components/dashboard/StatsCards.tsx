interface StatsCardsProps {
  page: number
  perPage: number
  total: number
  totalPages: number
  rowCount: number
  isFetching: boolean
}

export function StatsCards({
  page,
  perPage,
  total,
  totalPages,
  rowCount,
  isFetching,
}: StatsCardsProps) {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      aria-busy={isFetching}
    >
      <StatCard
        label="Current page"
        value={String(page)}
        hint={`of ${totalPages} pages`}
      />
      <StatCard
        label="Users on this page"
        value={String(rowCount)}
        hint={`per page: ${perPage}`}
      />
      <StatCard
        label="Total users (API)"
        value={String(total)}
        hint="from ReqRes demo API"
      />
      <StatCard
        label="Fetch status"
        value={isFetching ? 'Refreshing…' : 'Idle'}
        hint="RTK Query cache"
      />
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint: string
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">{hint}</p>
    </div>
  )
}

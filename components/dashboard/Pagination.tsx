interface PaginationProps {
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
  disabled?: boolean
}

export function Pagination({
  page,
  totalPages,
  onPrev,
  onNext,
  disabled,
}: PaginationProps) {
  const atFirst = page <= 1
  const atLast = page >= totalPages

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700"
      aria-label="Pagination"
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Page <span className="font-medium text-slate-900 dark:text-slate-200">{page}</span>
        {' · '}
        <span className="tabular-nums">{totalPages}</span> total
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={disabled || atFirst}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Previous page"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={disabled || atLast}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </nav>
  )
}

export default function UserSlugLoading() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6">
      <div className="mx-auto max-w-3xl animate-pulse rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="mx-auto h-36 w-36 shrink-0 rounded-2xl bg-slate-200 dark:bg-slate-700 sm:mx-0 sm:h-44 sm:w-44" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-8 w-2/3 max-w-xs rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-full max-w-sm rounded bg-slate-200 dark:bg-slate-700" />
          </div>
        </div>
      </div>
    </div>
  )
}

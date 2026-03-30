'use client'

export default function UserSlugError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Something went wrong
      </h2>
      <p className="max-w-md text-center text-sm text-slate-600 dark:text-slate-400">
        {error.message || 'Could not load this user from ReqRes.'}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
      >
        Try again
      </button>
    </div>
  )
}

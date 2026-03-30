import Link from 'next/link'

export default function UserNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 dark:bg-slate-950">
      <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
        User not found
      </h1>
      <p className="max-w-md text-center text-sm text-slate-600 dark:text-slate-400">
        No user exists for this URL slug, or ReqRes returned 404. Check the id in the
        address bar.
      </p>
      <Link
        href="/dashboard"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        ← Back to directory
      </Link>
    </div>
  )
}

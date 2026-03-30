import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 px-6 dark:bg-slate-950">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Learning Next.js 13
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          App Router, Redux Toolkit (RTK Query), TypeScript, and a real paginated
          API (ReqRes).
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-500"
          >
            Open dashboard
          </Link>
          <Link
            href="/advanced"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Advanced (App Router)
          </Link>
        </div>
      </div>
    </main>
  )
}

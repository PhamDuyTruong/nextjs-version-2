import type { Metadata } from 'next'
import Link from 'next/link'
import { ClearCookieButton } from './ClearCookieButton'
import { CookieReadout } from './CookieReadout'
import { MiddlewareBanner } from './MiddlewareBanner'
import { RouteHandlerDemo } from './RouteHandlerDemo'
import { ServerActionForm } from './ServerActionForm'

export const metadata: Metadata = {
  title: 'Next.js 13 — Advanced patterns',
  description:
    'Middleware, Route Handlers, Server Actions, cookies, generateStaticParams',
}

export default function AdvancedPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Next.js 13 — Nâng cao
            </h1>
            <Link
              href="/"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              ← Home
            </Link>
          </div>
          <MiddlewareBanner />
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-10 px-4 py-10 sm:px-6">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Server Actions + cookie + revalidatePath
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Form gọi action trên server; sau mutation gọi{' '}
            <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">revalidatePath</code> để
            làm mới Server Component đọc cookie.
          </p>
          <ServerActionForm />
          <CookieReadout />
          <ClearCookieButton />
        </section>

        <section>
          <RouteHandlerDemo />
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            SSG — danh sách path tĩnh
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">generateStaticParams</code>{' '}
            + <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">dynamicParams = false</code>
          </p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {['1', '2', '3'].map((id) => (
              <li key={id}>
                <Link
                  href={`/advanced/ssg/${id}`}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
                >
                  /advanced/ssg/{id}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

'use client'

import { useCallback, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useGetUsersQuery } from '@/features/users/usersApi'
import { Pagination } from './Pagination'
import { StatsCards } from './StatsCards'
import { UserTable } from './UserTable'

function parsePageParam(raw: string | null): number {
  const n = parseInt(raw ?? '1', 10)
  if (Number.isNaN(n) || n < 1) return 1
  return n
}

export default function DashboardClient() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const page = useMemo(
    () => parsePageParam(searchParams.get('page')),
    [searchParams],
  )

  const setPage = useCallback(
    (next: number) => {
      const params = new URLSearchParams(searchParams.toString())
      if (next <= 1) params.delete('page')
      else params.set('page', String(next))
      const q = params.toString()
      router.push(q ? `${pathname}?${q}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams],
  )

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetUsersQuery(page)

  const users = data?.data ?? []
  const safePage =
    data && page > data.total_pages ? data.total_pages : page

  useEffect(() => {
    if (!data || data.total_pages < 1) return
    if (page > data.total_pages) {
      setPage(data.total_pages)
    }
  }, [data, page, setPage])

  const showTableLoading = isLoading && !data

  if (isError) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 dark:border-red-900/50 dark:bg-red-950/40">
          <h2 className="text-lg font-semibold text-red-900 dark:text-red-200">
            Could not load users
          </h2>
          <p className="mt-2 text-sm text-red-800 dark:text-red-300">
            {error && 'status' in error
              ? `Request failed (${error.status}). Check the network or API.`
              : 'Unexpected error. Try again.'}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-6 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
          >
            Retry
          </button>
          <p className="mt-4 text-xs text-red-700/80 dark:text-red-400/90">
            Enterprise pattern: surface failures, offer retry, log to monitoring in
            real apps.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              User management
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Data from ReqRes · Redux Toolkit Query · URL{' '}
              <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">?page=</code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/advanced"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              Advanced patterns
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              ← Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {data ? (
          <StatsCards
            page={safePage}
            perPage={data.per_page}
            total={data.total}
            totalPages={data.total_pages}
            rowCount={users.length}
            isFetching={isFetching}
          />
        ) : (
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700"
              />
            ))}
          </div>
        )}

        <section className="mt-8" aria-labelledby="users-heading">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2
              id="users-heading"
              className="text-lg font-semibold text-slate-900 dark:text-white"
            >
              Directory
            </h2>
            {isFetching && !isLoading && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Updating…
              </span>
            )}
          </div>

          <UserTable users={users} isLoading={showTableLoading} />

          {data && (
            <Pagination
              page={safePage}
              totalPages={data.total_pages}
              onPrev={() => setPage(safePage - 1)}
              onNext={() => setPage(safePage + 1)}
              disabled={isFetching}
            />
          )}
        </section>
      </main>
    </div>
  )
}

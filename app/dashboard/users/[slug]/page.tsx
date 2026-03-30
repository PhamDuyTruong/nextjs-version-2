import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fetchUserBySlug } from '@/lib/reqres-fetch'

type PageProps = {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const user = await fetchUserBySlug(params.slug)
  if (!user) {
    return { title: 'User not found' }
  }
  return {
    title: `${user.first_name} ${user.last_name}`,
    description: `Profile for ${user.email}`,
  }
}

/**
 * Dynamic segment `[slug]` (same idea as `[id]` or `[postSlug]`):
 * - Folder name = param name: `params.slug`.
 * - Optional: `[[...slug]]` catch-all, `[...slug]` catch-all required segment — for nested paths.
 */
export default async function UserBySlugPage({ params }: PageProps) {
  const user = await fetchUserBySlug(params.slug)

  if (!user) {
    notFound()
  }

  const fullName = `${user.first_name} ${user.last_name}`

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            ← Back to directory
          </Link>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Route:{' '}
            <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">
              /dashboard/users/[slug]
            </code>
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-col gap-8 p-8 sm:flex-row sm:items-start">
            {/*
              next/image on App Router:
              - `fill` + parent `relative` + explicit height: responsive hero-style images.
              - `sizes` tells the browser which srcset width to pick (LCP + bandwidth).
              - `priority` for above-the-fold LCP image (detail hero).
              - Remote hosts must be allowed in next.config.js (remotePatterns).
            */}
            <div className="relative mx-auto h-36 w-36 shrink-0 sm:mx-0 sm:h-44 sm:w-44">
              <Image
                src={user.avatar}
                alt={fullName}
                fill
                priority
                sizes="(max-width: 640px) 144px, 176px"
                className="rounded-2xl bg-slate-200 object-cover dark:bg-slate-700"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                User ID (from URL slug)
              </p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                {fullName}
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{user.email}</p>
              <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Numeric id</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100">
                    {user.id}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">URL param</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100">
                    {params.slug}
                  </dd>
                </div>
              </dl>

              <p className="mt-8 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
                This page is a <strong>Server Component</strong>: data is fetched with{' '}
                <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">fetch</code>{' '}
                on the server using{' '}
                <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">
                  next: {'{'} revalidate: 120 {'}'}
                </code>
                . The list view still uses RTK Query on the client — compare both patterns
                in a real app: server fetch for SEO/first paint vs client cache for dashboards.
              </p>
            </div>
          </div>
        </article>
      </main>
    </div>
  )
}

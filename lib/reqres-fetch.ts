import type { ReqResUser, ReqResUserSingleResponse } from '@/features/users/types'

const REQRES_API = 'https://reqres.in/api'

/**
 * App Router + dynamic [slug]:
 * - `slug` is always a string from the URL (e.g. `/users/12` → `"12"`).
 * - Parse/validate before calling backend if your API expects a number or UUID.
 *
 * Fetch in a Server Component:
 * - Runs on the server (no CORS issues for server-side calls).
 * - `next.revalidate`: ISR-style cache (seconds). Use `cache: 'no-store'` for always-fresh data.
 * - Duplicate `fetch` to the same URL in the same request (e.g. page + generateMetadata) is deduped by Next.
 */
export async function fetchUserBySlug(slug: string): Promise<ReqResUser | null> {
  const id = slug.trim()
  if (!id) return null

  const res = await fetch(`${REQRES_API}/users/${encodeURIComponent(id)}`, {
    next: { revalidate: 120 },
  })

  if (res.status === 404) return null
  if (!res.ok) {
    throw new Error(`ReqRes responded with ${res.status}`)
  }

  const body = (await res.json()) as ReqResUserSingleResponse
  return body.data ?? null
}

'use client'

import { useEffect, useState } from 'react'

type Health = { ok?: boolean; service?: string; note?: string }
type Time = { iso?: string; note?: string }

export function RouteHandlerDemo() {
  const [health, setHealth] = useState<Health | null>(null)
  const [time, setTime] = useState<Time | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [h, t] = await Promise.all([
          fetch('/api/health').then((r) => r.json()),
          fetch('/api/time').then((r) => r.json()),
        ])
        if (!cancelled) {
          setHealth(h)
          setTime(t)
        }
      } catch {
        if (!cancelled) setErr('Fetch thất bại')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
        Route Handlers (client fetch)
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        GET <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">/api/health</code> và{' '}
        <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">/api/time</code>
      </p>
      {err ? (
        <p className="mt-2 text-sm text-red-600">{err}</p>
      ) : (
        <pre className="mt-3 max-h-40 overflow-auto rounded-lg bg-slate-950 p-3 text-xs text-emerald-400">
          {JSON.stringify({ health, time }, null, 2)}
        </pre>
      )}
    </div>
  )
}

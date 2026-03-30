import { headers } from 'next/headers'

/** Đọc header do `middleware.ts` gắn vào request (Edge → Node server). */
export async function MiddlewareBanner() {
  const h = headers()
  const pathname = h.get('x-middleware-pathname')

  return (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      Middleware đã set{' '}
      <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">x-middleware-pathname</code>
      :{' '}
      <span className="font-mono text-slate-700 dark:text-slate-300">
        {pathname ?? '(không có — kiểm tra matcher)'}
      </span>
    </p>
  )
}

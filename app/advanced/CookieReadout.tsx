import { cookies } from 'next/headers'

export async function CookieReadout() {
  const value = cookies().get('learn-demo')?.value

  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 dark:border-slate-600 dark:bg-slate-800/50">
      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
        Cookie <code className="rounded bg-white px-1 dark:bg-slate-900">learn-demo</code> (server
        read)
      </p>
      <p className="mt-1 font-mono text-sm text-slate-900 dark:text-slate-100">
        {value ? `"${value}"` : '— chưa có — dùng form bên trên'}
      </p>
    </div>
  )
}

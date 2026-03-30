import Link from 'next/link'

type Props = { params: { id: string } }

/**
 * SSG: build-time tạo sẵn các path. Chỉ `1`–`3` hợp lệ vì `dynamicParams = false`.
 * (Trên production, `next build` sẽ liệt kê các route static này.)
 */
export async function generateStaticParams(): Promise<{ id: string }[]> {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}

export const dynamicParams = false

export default function SsgDemoPage({ params }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        generateStaticParams + dynamicParams
      </p>
      <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
        Segment: {params.id}
      </h2>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        Thử mở <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">/advanced/ssg/99</code>{' '}
        → 404 (không có trong generateStaticParams và không cho phép thêm động).
      </p>
      <Link
        href="/advanced"
        className="mt-6 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
      >
        ← Về Advanced
      </Link>
    </div>
  )
}

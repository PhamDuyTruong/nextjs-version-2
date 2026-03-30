import Image from 'next/image'
import Link from 'next/link'
import type { ReqResUser } from '@/features/users/types'

interface UserTableProps {
  users: ReqResUser[]
  isLoading: boolean
}

export function UserTable({ users, isLoading }: UserTableProps) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="animate-pulse bg-slate-100 p-8 dark:bg-slate-800" />
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-600 dark:border-slate-600 dark:text-slate-400">
        No users on this page.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
        <thead className="bg-slate-50 dark:bg-slate-800/80">
          <tr>
            <th
              scope="col"
              className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              User
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              Email
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              ID
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
          {users.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50"
            >
              <td className="whitespace-nowrap px-4 py-3">
                <Link
                  href={`/dashboard/users/${user.id}`}
                  className="group flex items-center gap-3 rounded-lg outline-none ring-indigo-500 focus-visible:ring-2"
                  aria-label={`Open profile for ${user.first_name} ${user.last_name}`}
                >
                  <Image
                    src={user.avatar}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full bg-slate-200 object-cover transition group-hover:ring-2 group-hover:ring-indigo-400 dark:bg-slate-700"
                  />
                  <span className="font-medium text-slate-900 underline-offset-2 group-hover:text-indigo-600 group-hover:underline dark:text-slate-100 dark:group-hover:text-indigo-400">
                    {user.first_name} {user.last_name}
                  </span>
                </Link>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                {user.email}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-500 dark:text-slate-400">
                {user.id}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

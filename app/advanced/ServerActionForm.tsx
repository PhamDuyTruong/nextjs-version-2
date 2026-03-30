'use client'

import { useState, useTransition, type FormEvent } from 'react'
import type { DemoActionState } from './actions'
import { submitDemoMessage } from './actions'

export function ServerActionForm() {
  const [state, setState] = useState<DemoActionState | null>(null)
  const [pending, startTransition] = useTransition()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    startTransition(() => {
      submitDemoMessage(formData).then(setState)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        Gửi qua Server Action (lưu cookie)
        <input
          name="message"
          type="text"
          placeholder="Ví dụ: hello from server action"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
      >
        {pending ? 'Đang gửi…' : 'Submit'}
      </button>
      {state?.message ? (
        <p
          className={`text-sm ${state.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-300'}`}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  )
}

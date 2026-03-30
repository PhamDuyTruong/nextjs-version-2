'use client'

import { clearDemoCookie } from './actions'

export function ClearCookieButton() {
  return (
    <button
      type="button"
      onClick={() => clearDemoCookie()}
      className="text-xs font-medium text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
    >
      Xóa cookie demo
    </button>
  )
}

import { NextResponse } from 'next/server'

/**
 * Route Handler (App Router): thay `pages/api/*`.
 * File `route.ts` export GET/POST/… — chạy trên server, có thể dùng cho webhook, BFF, proxy.
 */
export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'learning-nextjs',
    note: 'Route Handler GET — dùng cho health check, proxy API nội bộ',
  })
}

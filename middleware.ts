import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware (Edge) chạy trước request tới matched routes:
 * - rewrite / redirect / set header cho downstream (Server Components đọc qua `headers()`).
 * - không thay thế auth đầy đủ — chỉ layer đầu (cookie, JWT edge, rate limit…).
 */
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-middleware-pathname', request.nextUrl.pathname)

  return NextResponse.next({
    request: { headers: requestHeaders },
  })
}

export const config = {
  matcher: ['/dashboard/:path*', '/advanced/:path*', '/api/:path*'],
}

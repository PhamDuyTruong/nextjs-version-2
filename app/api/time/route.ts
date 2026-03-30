import { NextResponse } from 'next/server'

/** Luôn động: không cache response (demo so với ISR / static). */
export const dynamic = 'force-dynamic'

export function GET() {
  return NextResponse.json({
    iso: new Date().toISOString(),
    note: 'segment `dynamic = force-dynamic` — mỗi request giá trị mới',
  })
}

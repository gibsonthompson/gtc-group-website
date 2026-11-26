import { NextResponse, type NextRequest } from 'next/server'
import { ADMIN_COOKIE, verifySessionToken } from './lib/admin-session'

// Every /api/admin route requires a valid signed admin session, except the login route itself.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/api/admin/auth') return NextResponse.next()

  const ok = await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value)
  if (!ok) {
    return NextResponse.json({ error: 'Admin sign-in required' }, { status: 401 })
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/api/admin/:path*'],
}

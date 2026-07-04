import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isValidSessionToken } from '@/lib/admin-auth'

const PUBLIC_API_PATHS = ['/api/admin/login', '/api/admin/logout']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (PUBLIC_API_PATHS.includes(pathname)) {
    return NextResponse.next()
  }

  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const token = request.cookies.get('admin_token')?.value
    const authorized = isValidSessionToken(token, process.env.ADMIN_SECRET_TOKEN)

    if (!authorized) {
      if (pathname.startsWith('/api/admin')) {
        return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 })
      }
      const loginUrl = new URL('/admin-login', request.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}

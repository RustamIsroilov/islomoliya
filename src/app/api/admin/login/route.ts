import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { createSessionToken, isRateLimited } from '@/lib/admin-auth'

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local'
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Juda ko\'p urinish. Keyinroq qaytadan urining.' }, { status: 429 })
  }

  const { password } = await request.json()
  const validToken = process.env.ADMIN_SECRET_TOKEN

  const a = Buffer.from(password ?? '')
  const b = Buffer.from(validToken ?? '')
  const matches = !!validToken && a.length === b.length && crypto.timingSafeEqual(a, b)

  if (!matches) {
    return NextResponse.json({ error: 'Noto\'g\'ri parol' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set('admin_token', createSessionToken(validToken), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 kun
    path: '/',
  })
  return response
}

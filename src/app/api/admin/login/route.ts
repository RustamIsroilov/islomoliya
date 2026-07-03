import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { password } = await request.json()
  const validToken = process.env.ADMIN_SECRET_TOKEN

  if (!validToken || password !== validToken) {
    return NextResponse.json({ error: 'Noto\'g\'ri parol' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set('admin_token', validToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 kun
    path: '/',
  })
  return response
}

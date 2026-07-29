import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function GET() {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('agent_sources')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const type = body?.type === 'telegram' ? 'telegram' : body?.type === 'sayt' ? 'sayt' : null
  const url = typeof body?.url === 'string' ? body.url.trim() : ''

  if (!name || !type || !url) {
    return NextResponse.json({ error: "Nomi, turi va URL to'ldirilishi shart" }, { status: 400 })
  }
  if (type === 'sayt' && !/^https?:\/\//.test(url)) {
    return NextResponse.json({ error: "Sayt URL'i http(s):// bilan boshlanishi kerak" }, { status: 400 })
  }
  if (type === 'telegram' && !/^(@|https?:\/\/t\.me\/|t\.me\/)?[A-Za-z0-9_/]+$/.test(url)) {
    return NextResponse.json({ error: "Telegram kanal: @username yoki t.me/username ko'rinishida kiriting" }, { status: 400 })
  }

  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('agent_sources')
    .insert({ name, type, url })
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data }, { status: 201 })
}

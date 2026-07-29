import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

type Params = { params: Promise<{ id: string }> }

const ALLOWED_FIELDS = ['name', 'type', 'url', 'is_active'] as const

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: "Noto'g'ri so'rov" }, { status: 400 })
  }
  const update: Record<string, unknown> = {}
  for (const f of ALLOWED_FIELDS) {
    if (f in body) update[f] = (body as Record<string, unknown>)[f]
  }
  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: "O'zgartiriladigan maydon yo'q" }, { status: 400 })
  }
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('agent_sources')
    .update(update)
    .eq('id', id)
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function DELETE(_: Request, { params }: Params) {
  const { id } = await params
  const supabase = createAdminClient()
  const { error } = await supabase.from('agent_sources').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

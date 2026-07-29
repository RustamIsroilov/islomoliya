import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function GET(request: Request) {
  const status = new URL(request.url).searchParams.get('status')
  const supabase = createAdminClient()

  let query = supabase
    .from('agent_items')
    .select('*, source:agent_sources(name)')
    .order('created_at', { ascending: false })
    .limit(300)
  if (status) query = query.eq('status', status)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

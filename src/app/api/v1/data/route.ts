import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// B2B API — API key autentifikatsiya bilan
export async function GET(request: Request) {
  const apiKey = request.headers.get('x-api-key')
  if (!apiKey) {
    return NextResponse.json({ error: 'API key talab qilinadi' }, { status: 401 })
  }

  const supabase = await createClient()

  // API key tekshiruvi
  const { data: subscriber, error: subError } = await supabase
    .from('b2b_subscribers')
    .select('*')
    .eq('api_key', apiKey)
    .eq('is_active', true)
    .single()

  if (subError || !subscriber) {
    return NextResponse.json({ error: 'Yaroqsiz API key' }, { status: 403 })
  }

  const { data, error } = await supabase
    .from('products')
    .select('*, institution:institutions(name_uz, name_ru, type, logo_url, website)')
    .eq('is_active', true)
    .order('updated_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({
    meta: { plan: subscriber.plan, count: data?.length ?? 0 },
    data,
  })
}

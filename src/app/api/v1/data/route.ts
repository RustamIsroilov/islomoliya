import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

// B2B API — API key autentifikatsiya bilan
export async function GET(request: Request) {
  const apiKey = request.headers.get('x-api-key')
  if (!apiKey) {
    return NextResponse.json({ error: 'API key talab qilinadi' }, { status: 401 })
  }

  // b2b_subscribers RLS bilan faqat service_role uchun ochiq — shu sabab
  // admin client kerak, anon client bilan qator hech qachon qaytmaydi.
  const admin = createAdminClient()
  const { data: subscriber, error: subError } = await admin
    .from('b2b_subscribers')
    .select('*')
    .eq('api_key', apiKey)
    .eq('is_active', true)
    .single()

  if (subError || !subscriber) {
    return NextResponse.json({ error: 'Yaroqsiz API key' }, { status: 403 })
  }

  // Oylik so'rov limiti — yangi oy boshlansa hisoblagich qayta boshlanadi
  const today = new Date().toISOString().slice(0, 10)
  const isNewMonth = today.slice(0, 7) !== String(subscriber.usage_reset_at).slice(0, 7)
  const requestsUsed = isNewMonth ? 0 : subscriber.requests_used

  if (requestsUsed >= subscriber.api_requests_limit) {
    return NextResponse.json(
      { error: 'Oylik so\'rov limiti tugadi', meta: { plan: subscriber.plan, limit: subscriber.api_requests_limit } },
      { status: 429 }
    )
  }

  await admin
    .from('b2b_subscribers')
    .update({
      requests_used: requestsUsed + 1,
      usage_reset_at: isNewMonth ? today : subscriber.usage_reset_at,
    })
    .eq('id', subscriber.id)

  const { data, error } = await admin
    .from('products')
    .select('*, institution:institutions(name_uz, type, logo_url, website)')
    .eq('is_active', true)
    .order('updated_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({
    meta: {
      plan: subscriber.plan,
      count: data?.length ?? 0,
      requests_used: requestsUsed + 1,
      requests_limit: subscriber.api_requests_limit,
    },
    data,
  })
}

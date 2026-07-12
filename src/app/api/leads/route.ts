import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { notifyTelegram } from '@/lib/notify'

export async function POST(request: Request) {
  const body = await request.json()
  const { product_id, institution_id, client_type, full_name, phone, email, company_name, inn, amount_requested, utm_source } = body

  if (!product_id || !full_name || !phone || !client_type) {
    return NextResponse.json({ error: 'Majburiy maydonlar to\'ldirilmagan' }, { status: 400 })
  }

  const supabase = await createClient()
  const { data, error } = await supabase.from('leads').insert({
    product_id, institution_id, client_type, full_name, phone,
    email, company_name, inn, amount_requested,
    utm_source: utm_source ?? request.headers.get('referer'),
    status: 'new',
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  void notifyTelegram(
    `🆕 <b>Yangi lead</b>\n${full_name}\n📞 ${phone}${email ? `\n✉️ ${email}` : ''}${amount_requested ? `\n💰 ${amount_requested.toLocaleString('uz')} so'm` : ''}`
  )

  return NextResponse.json({ data }, { status: 201 })
}

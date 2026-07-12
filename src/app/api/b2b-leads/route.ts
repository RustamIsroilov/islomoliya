import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { notifyTelegram } from '@/lib/notify'

export async function POST(request: Request) {
  const { company, email, phone, org_type, plan } = await request.json()

  if (!company || !email || !org_type) {
    return NextResponse.json({ error: 'Majburiy maydonlar to\'ldirilmagan' }, { status: 400 })
  }

  const supabase = await createClient()
  const { error } = await supabase.from('b2b_leads').insert({
    company_name: company,
    email,
    phone: phone || undefined,
    org_type,
    plan: plan || undefined,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  void notifyTelegram(`🏢 <b>Yangi B2B so'rov</b>\n${company}\n✉️ ${email}${phone ? `\n📞 ${phone}` : ''}\n${org_type}${plan ? ` · ${plan}` : ''}`)

  return NextResponse.json({ ok: true }, { status: 201 })
}

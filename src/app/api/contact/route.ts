import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { notifyTelegram } from '@/lib/notify'

export async function POST(request: Request) {
  const { name, email, message } = await request.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Majburiy maydonlar to\'ldirilmagan' }, { status: 400 })
  }

  const supabase = await createClient()
  const { error } = await supabase.from('contact_messages').insert({ name, email, message })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  void notifyTelegram(`📩 <b>Yangi aloqa xabari</b>\n${name}\n✉️ ${email}\n\n${message}`)

  return NextResponse.json({ ok: true }, { status: 201 })
}

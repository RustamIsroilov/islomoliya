import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import type { AgentItem } from '@/lib/types'

type Params = { params: Promise<{ id: string }> }
type AdminClient = ReturnType<typeof createAdminClient>

/**
 * Tasdiqlangan taklifni asosiy bazaga qo'llash.
 * Muvaffaqiyatda null, aks holda xato matnini qaytaradi.
 */
async function applyItem(supabase: AdminClient, item: AgentItem): Promise<string | null> {
  const p = item.payload ?? {}

  // Faqat ma'lumot — bazaga hech narsa yozilmaydi
  if (item.kind === 'malumot') return null

  if (item.kind === 'yangi_institut') {
    const inst = p.institution
    if (!inst?.name_uz) return "Taklifda tashkilot ma'lumoti yo'q"
    const { data: exist } = await supabase
      .from('institutions').select('id').ilike('name_uz', inst.name_uz).limit(1)
    if (exist && exist.length > 0) return null // allaqachon mavjud
    const { error } = await supabase.from('institutions').insert({
      name_uz: inst.name_uz,
      type: inst.type ?? 'boshqa',
      website: inst.website ?? null,
      phone: inst.phone ?? null,
      is_active: true,
    })
    return error ? error.message : null
  }

  if (item.kind === 'yangi_mahsulot') {
    const pr = p.product
    if (!p.institution_name || !pr?.name_uz || !pr.contract_type) {
      return "Taklif to'liq emas (tashkilot yoki mahsulot ma'lumoti yetishmaydi)"
    }
    // Institutni topamiz, bo'lmasa yaratamiz
    let institutionId: string | undefined
    const { data: found } = await supabase
      .from('institutions').select('id')
      .ilike('name_uz', `%${p.institution_name.replace(/[%_]/g, '')}%`)
      .limit(1)
    if (found && found.length > 0) {
      institutionId = found[0].id
    } else {
      const { data: created, error: cErr } = await supabase
        .from('institutions')
        .insert({ name_uz: p.institution_name, type: p.institution_type ?? 'boshqa', is_active: true })
        .select('id')
        .single()
      if (cErr) return `Institut yaratishda xato: ${cErr.message}`
      institutionId = created.id
    }
    const { error } = await supabase.from('products').insert({
      institution_id: institutionId,
      name_uz: pr.name_uz,
      category: pr.category ?? 'boshqa',
      contract_type: pr.contract_type,
      min_amount: pr.min_amount ?? 0,
      max_amount: pr.max_amount ?? pr.min_amount ?? 0,
      profit_rate_min: pr.profit_rate_min ?? 0,
      profit_rate_max: pr.profit_rate_max ?? pr.profit_rate_min ?? 0,
      term_min_months: pr.term_min_months ?? 0,
      term_max_months: pr.term_max_months ?? pr.term_min_months ?? 0,
      currency: pr.currency ?? 'UZS',
      target_client: pr.target_client ?? 'ikkalasi',
      description_uz: pr.description_uz ?? null,
      is_active: true,
    })
    return error ? error.message : null
  }

  if (item.kind === 'mahsulot_yangilash') {
    if (!p.product_id || !p.changes || Object.keys(p.changes).length === 0) {
      return "Taklifda o'zgarishlar yo'q"
    }
    const { error } = await supabase
      .from('products').update(p.changes).eq('id', p.product_id)
    return error ? error.message : null
  }

  return "Noma'lum taklif turi"
}

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params
  const body = await request.json().catch(() => null)
  const action = body?.action
  if (action !== 'approve' && action !== 'reject') {
    return NextResponse.json({ error: "action 'approve' yoki 'reject' bo'lishi kerak" }, { status: 400 })
  }

  const supabase = createAdminClient()
  const { data: item, error } = await supabase
    .from('agent_items').select('*').eq('id', id).single()
  if (error || !item) {
    return NextResponse.json({ error: 'Taklif topilmadi' }, { status: 404 })
  }
  if (item.status !== 'pending') {
    return NextResponse.json({ error: "Bu taklif allaqachon ko'rib chiqilgan" }, { status: 409 })
  }

  if (action === 'approve') {
    const applyError = await applyItem(supabase, item as AgentItem)
    if (applyError) {
      await supabase.from('agent_items').update({ apply_error: applyError }).eq('id', id)
      return NextResponse.json({ error: applyError }, { status: 500 })
    }
  }

  const { data: updated, error: uErr } = await supabase
    .from('agent_items')
    .update({
      status: action === 'approve' ? 'approved' : 'rejected',
      reviewed_at: new Date().toISOString(),
      apply_error: null,
    })
    .eq('id', id)
    .select()
    .single()
  if (uErr) return NextResponse.json({ error: uErr.message }, { status: 500 })
  return NextResponse.json({ data: updated })
}

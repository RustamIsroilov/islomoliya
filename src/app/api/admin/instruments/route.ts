import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { ALL_INSTRUMENTS } from '@/lib/instruments'
import type { Instrument } from '@/lib/types'

/** Barcha 20 instrument — DB'da tahrirlangani bo'lsa o'shani, bo'lmasa standart matnni qaytaradi. */
export async function GET() {
  const supabase = createAdminClient()
  const { data, error } = await supabase.from('instruments').select('*')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const bySlug = Object.fromEntries((data ?? []).map((row) => [row.slug, row as Instrument]))
  const merged = ALL_INSTRUMENTS.map((def) => {
    const row = bySlug[def.slug]
    return row ?? {
      slug: def.slug,
      group_slug: '',
      name_uz: def.name_uz,
      short_uz: def.short_uz,
      sort_order: 0,
      updated_at: '',
    }
  })
  return NextResponse.json({ data: merged })
}

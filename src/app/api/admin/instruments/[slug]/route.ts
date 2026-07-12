import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { INSTRUMENT_GROUPS } from '@/lib/instruments'

type Params = { params: Promise<{ slug: string }> }

const GROUP_BY_SLUG: Record<string, string> = Object.fromEntries(
  INSTRUMENT_GROUPS.flatMap((g) => g.instruments.map((i) => [i.slug, g.slug])),
)

export async function PATCH(request: Request, { params }: Params) {
  const { slug } = await params
  const groupSlug = GROUP_BY_SLUG[slug]
  if (!groupSlug) {
    return NextResponse.json({ error: 'Noma\'lum instrument' }, { status: 404 })
  }

  const { name_uz, short_uz } = await request.json()
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('instruments')
    .upsert({ slug, group_slug: groupSlug, name_uz, short_uz }, { onConflict: 'slug' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

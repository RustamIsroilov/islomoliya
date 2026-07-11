import { createClient } from '@/lib/supabase/server'
import { DEMO_INSTITUTIONS, DEMO_PRODUCTS, DEMO_ARTICLES } from '@/lib/demo-data'
import { INSTRUMENT_GROUPS, type InstrumentGroup } from '@/lib/instruments'
import type { Institution, Product, Instrument, Article } from '@/lib/types'

/**
 * Ma'lumot-kirish qatlami.
 *
 * Har bir funksiya avval Supabase'dan o'qishga urinadi. Agar ulanish yo'q
 * bo'lsa yoki baza bo'sh bo'lsa — demo ma'lumotlarga qaytadi, shunda sayt
 * doim to'liq ko'rinadi. Real credential qo'shilganda avtomatik bazaga o'tadi.
 */

/** Barcha faol mahsulotlar (eng yangi birinchi). */
export async function getProducts(): Promise<Product[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('products')
      .select('*, institution:institutions(*)')
      .eq('is_active', true)
      .order('updated_at', { ascending: false })
    if (data && data.length > 0) return data as Product[]
  } catch {
    // Supabase ulanmagan
  }
  return DEMO_PRODUCTS
}

/** Bosh sahifa uchun so'nggi mahsulotlar. */
export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const products = await getProducts()
  return products.slice(0, limit)
}

/** Umumiy faol mahsulotlar soni (bosh sahifa statistikasi uchun). */
export async function getProductCount(): Promise<number> {
  const products = await getProducts()
  return products.length
}

/** Bitta mahsulot id bo'yicha (institution bilan). */
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('products')
      .select('*, institution:institutions(*)')
      .eq('id', id)
      .eq('is_active', true)
      .single()
    if (data) return data as Product
  } catch {
    // Supabase ulanmagan
  }
  return DEMO_PRODUCTS.find(p => p.id === id) ?? null
}

/** Faol muassasalar. */
export async function getInstitutions(): Promise<Institution[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('institutions')
      .select('*')
      .eq('is_active', true)
      .order('is_featured', { ascending: false })
    if (data && data.length > 0) return data as Institution[]
  } catch {
    // Supabase ulanmagan
  }
  return DEMO_INSTITUTIONS
}

/** Bosh sahifadagi tanlangan muassasalar soni. */
export async function getInstitutionCount(): Promise<number> {
  const institutions = await getInstitutions()
  return institutions.length
}

/**
 * Instrumentlar guruhlari — statik struktura (instruments.ts) + admin panelda
 * tahrirlangan nom/tavsif (DB) birlashtiriladi. DB'da yozuv bo'lmasa, statik
 * matn ishlatiladi.
 */
export async function getInstrumentGroups(): Promise<InstrumentGroup[]> {
  let overrides: Record<string, Instrument> = {}
  try {
    const supabase = await createClient()
    const { data } = await supabase.from('instruments').select('*')
    if (data && data.length > 0) {
      overrides = Object.fromEntries((data as Instrument[]).map(i => [i.slug, i]))
    }
  } catch {
    // Supabase ulanmagan
  }
  if (Object.keys(overrides).length === 0) return INSTRUMENT_GROUPS
  return INSTRUMENT_GROUPS.map(group => ({
    ...group,
    instruments: group.instruments.map(inst => {
      const override = overrides[inst.slug]
      return override ? { ...inst, name_uz: override.name_uz, short_uz: override.short_uz } : inst
    }),
  }))
}

/** Faqat e'lon qilingan maqolalar (eng yangi birinchi). */
export async function getArticles(): Promise<Article[]> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('articles')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    if (data && data.length > 0) return data as Article[]
  } catch {
    // Supabase ulanmagan
  }
  return DEMO_ARTICLES
}

/** Bitta maqola slug bo'yicha. */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()
    if (data) return data as Article
  } catch {
    // Supabase ulanmagan
  }
  return DEMO_ARTICLES.find(a => a.slug === slug) ?? null
}

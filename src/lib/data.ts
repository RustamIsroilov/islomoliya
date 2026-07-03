import { createClient } from '@/lib/supabase/server'
import { DEMO_INSTITUTIONS, DEMO_PRODUCTS } from '@/lib/demo-data'
import type { Institution, Product } from '@/lib/types'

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

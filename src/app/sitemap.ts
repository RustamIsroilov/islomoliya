import type { MetadataRoute } from 'next'
import { getProducts } from '@/lib/data'

const BASE = 'https://islomoliya.uz'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts()

  // articles jadvali hali yo'q — keyinchalik qo'shiladi
  const articles: { slug: string; updated_at: string }[] = []

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/mahsulotlar`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/instrumentlar`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/solishtirish`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/kalkulator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/maqolalar`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/b2b`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/haqida`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/aloqa`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ]

  const productPages: MetadataRoute.Sitemap = (products ?? []).map(p => ({
    url: `${BASE}/mahsulotlar/${p.id}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const articlePages: MetadataRoute.Sitemap = (articles ?? []).map(a => ({
    url: `${BASE}/maqolalar/${a.slug}`,
    lastModified: new Date(a.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...productPages, ...articlePages]
}

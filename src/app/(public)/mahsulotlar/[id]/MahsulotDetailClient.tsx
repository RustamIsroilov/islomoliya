'use client'

import { contractLabel } from '@/lib/instruments'
import { useLocalize } from '@/lib/script-context'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import LeadModal from '@/components/products/LeadModal'
import Link from 'next/link'
import type { Product } from '@/lib/types'

const CATEGORY_LABELS: Record<string, string> = {
  uy: 'Uy-joy', mashina: 'Avtomobil', biznes: 'Biznes', depozit: 'Depozit', boshqa: 'Boshqa',
}

function fmt(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} mlrd so'm`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} mln so'm`
  return n.toLocaleString('uz') + ' so\'m'
}

export default function MahsulotDetailClient({ product }: { product: Product }) {
  const t = useLocalize()

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link href="/mahsulotlar" className="hover:text-emerald-600">{t('Mahsulotlar')}</Link>
        <span>/</span>
        <span className="text-slate-600">{t(product.name_uz)}</span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: details */}
        <div className="md:col-span-2 space-y-5">
          <div>
            <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              {t(contractLabel(product.contract_type))}
            </Badge>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">{t(product.name_uz)}</h1>
            <p className="text-slate-500 text-sm">{t(product.institution?.name_uz)}</p>
          </div>

          <Card className="border-slate-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-slate-700">{t('Moliyalashtirish shartlari')}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Miqdor')}</span>
                <p className="font-semibold text-slate-800 mt-0.5">
                  {t(fmt(product.min_amount))} — {t(fmt(product.max_amount))}
                </p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Foyda stavkasi')}</span>
                <p className="font-semibold text-slate-800 mt-0.5">
                  {product.profit_rate_min}% — {product.profit_rate_max}% {t('yillik')}
                </p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Muddat')}</span>
                <p className="font-semibold text-slate-800 mt-0.5">
                  {product.term_min_months} — {product.term_max_months} {t('oy')}
                </p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Valyuta')}</span>
                <p className="font-semibold text-slate-800 mt-0.5">{product.currency}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Kategoriya')}</span>
                <p className="font-semibold text-slate-800 mt-0.5">
                  {t(CATEGORY_LABELS[product.category] ?? product.category)}
                </p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-wide">{t('Mijoz turi')}</span>
                <p className="font-semibold text-slate-800 mt-0.5 capitalize">{t(product.target_client)}</p>
              </div>
            </CardContent>
          </Card>

          {product.description_uz && (
            <Card className="border-slate-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-base text-slate-700">{t('Mahsulot haqida')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed">{t(product.description_uz)}</p>
              </CardContent>
            </Card>
          )}

          {/* Shartnoma tushuntirishi */}
          <Card className="border-emerald-50 bg-emerald-50/50">
            <CardContent className="pt-4">
              <div className="flex gap-3">
                <span className="text-emerald-600 text-xl mt-0.5">☑️</span>
                <div>
                  <p className="text-sm font-medium text-emerald-800 mb-1">{t('100% shariatga mos')}</p>
                  <p className="text-xs text-emerald-700">
                    {t("Bu mahsulot riba (foiz) o'z ichiga olmaydi. Barcha shartnomalar islom huquqi — fiqh qoidalariga muvofiq tuziladi.")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: action card */}
        <div className="space-y-4">
          <Card className="border-emerald-100 shadow-sm sticky top-20">
            <CardContent className="pt-5 space-y-3">
              <div className="text-center pb-2 border-b border-slate-100">
                <p className="text-xs text-slate-400 mb-0.5">{t('Foyda stavkasi')}</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {product.profit_rate_min}%
                  <span className="text-base font-normal text-slate-400"> {t('dan')}</span>
                </p>
              </div>
              <LeadModal
                productId={product.id}
                institutionId={product.institution_id}
                productName={product.name_uz}
              />
              <Button variant="outline" className="w-full" render={<Link href="/solishtirish" />}>
                {t('Solishtirish')}
              </Button>
              <Button variant="ghost" className="w-full text-sm" render={<Link href="/kalkulator" />}>
                {t('Kalkulator')}
              </Button>
            </CardContent>
          </Card>

          {product.institution && (
            <Card className="border-slate-100">
              <CardContent className="pt-4">
                <p className="text-xs text-slate-400 mb-1">{t('Muassasa')}</p>
                <p className="font-semibold text-slate-800 text-sm">{t(product.institution.name_uz)}</p>
                {product.institution.website && (
                  <a
                    href={product.institution.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-600 hover:underline mt-1 block"
                  >
                    {t('Rasmiy sayt')} →
                  </a>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </main>
  )
}

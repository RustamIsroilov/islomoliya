'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import LeadModal from '@/components/products/LeadModal'
import { contractLabel } from '@/lib/instruments'
import { useLocalize } from '@/lib/script-context'
import type { Product } from '@/lib/types'
import Link from 'next/link'

const ROWS: { key: keyof Product | string; label: string; render?: (p: Product) => string }[] = [
  { key: 'institution', label: 'Muassasa', render: p => (p.institution as { name_uz: string } | undefined)?.name_uz ?? '—' },
  { key: 'contract_type', label: 'Shartnoma turi' },
  { key: 'profit_rate', label: 'Foyda stavkasi', render: p => `${p.profit_rate_min}% — ${p.profit_rate_max}%` },
  { key: 'amount', label: 'Miqdor', render: p => `${fmtM(p.min_amount)} — ${fmtM(p.max_amount)}` },
  { key: 'term', label: 'Muddat', render: p => `${p.term_min_months} — ${p.term_max_months} oy` },
  { key: 'currency', label: 'Valyuta' },
  { key: 'target_client', label: 'Mijoz turi' },
  { key: 'category', label: 'Kategoriya' },
]

function fmtM(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} mlrd`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} mln`
  return n.toLocaleString('uz')
}

interface Props { products: Product[] }

const MAX = 3

export default function SolishtirishClient({ products }: Props) {
  const [selected, setSelected] = useState<Product[]>([])
  const t = useLocalize()

  function toggle(p: Product) {
    setSelected(prev => {
      if (prev.find(x => x.id === p.id)) return prev.filter(x => x.id !== p.id)
      if (prev.length >= MAX) return prev
      return [...prev, p]
    })
  }

  const isSelected = (p: Product) => selected.some(x => x.id === p.id)

  return (
    <div className="space-y-8">
      {/* Product picker */}
      <div>
        <p className="text-sm font-medium text-slate-700 mb-3">
          {t('Mahsulot tanlang')} (maksimum {MAX} ta):
          <span className="ml-2 text-emerald-600">{selected.length}/{MAX}</span>
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {products.map(p => {
            const active = isSelected(p)
            return (
              <button
                key={p.id}
                onClick={() => toggle(p)}
                disabled={!active && selected.length >= MAX}
                className={`text-left px-4 py-3 rounded-xl border-2 transition-all text-sm ${
                  active
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 bg-white hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-slate-800 leading-snug">{t(p.name_uz)}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {t((p.institution as { name_uz: string } | undefined)?.name_uz)}
                    </p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 shrink-0 text-xs">
                    {t(contractLabel(p.contract_type))}
                  </Badge>
                </div>
                <p className="text-emerald-600 font-semibold text-sm mt-2">
                  {p.profit_rate_min}%–{p.profit_rate_max}% · {p.term_min_months}–{p.term_max_months} {t('oy')}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Compare table */}
      {selected.length >= 2 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-4 py-3 text-slate-500 font-medium w-36">{t('Parametr')}</th>
                {selected.map((p, i) => (
                  <th key={p.id} className="px-4 py-3 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Badge className={i === 0 ? 'bg-emerald-100 text-emerald-700' : i === 1 ? 'bg-teal-100 text-teal-700' : 'bg-purple-100 text-purple-700'}>
                        {i + 1}
                      </Badge>
                      <span className="font-semibold text-slate-800 text-xs leading-snug max-w-[120px]">{t(p.name_uz)}</span>
                      <span className="text-xs text-slate-400">
                        {t((p.institution as { name_uz: string } | undefined)?.name_uz)}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => {
                const vals = selected.map(p =>
                  row.render ? row.render(p) : String((p as unknown as Record<string, unknown>)[row.key as string] ?? '—')
                )
                // eng yaxshi qiymatni belgilash (foyda stavkasi uchun eng past = yaxshi)
                const isRateRow = row.key === 'profit_rate'
                const minVal = isRateRow ? Math.min(...selected.map(p => p.profit_rate_min)) : null

                return (
                  <tr key={row.key as string} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-4 py-3 text-slate-500 font-medium text-xs">{t(row.label)}</td>
                    {selected.map((p, i) => {
                      const isBest = isRateRow && p.profit_rate_min === minVal
                      return (
                        <td key={p.id} className={`px-4 py-3 text-center font-medium ${isBest ? 'text-emerald-600' : 'text-slate-800'}`}>
                          {t(vals[i])}
                          {isBest && <span className="ml-1 text-xs">✓</span>}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
              {/* Action row */}
              <tr className="bg-slate-50/50">
                <td className="px-4 py-3" />
                {selected.map(p => (
                  <td key={p.id} className="px-4 py-3 text-center space-y-2">
                    <LeadModal
                      productId={p.id}
                      institutionId={p.institution_id}
                      productName={p.name_uz}
                      triggerLabel={t('Ariza berish')}
                    />
                    <div>
                      <Link href={`/mahsulotlar/${p.id}`}
                        className="text-xs text-emerald-600 hover:underline block">
                        {t('Batafsil')} →
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-14 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
          <p className="text-lg mb-1">{t('Kamida 2 ta mahsulot tanlang')}</p>
          <p className="text-sm">{t('Yuqoridan mahsulotlarni belgilang')}</p>
        </div>
      )}

      {selected.length > 0 && (
        <button onClick={() => setSelected([])} className="text-sm text-slate-400 hover:text-red-500 transition-colors">
          {t('Tanlovni tozalash')}
        </button>
      )}
    </div>
  )
}

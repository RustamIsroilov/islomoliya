import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { contractLabel } from '@/lib/instruments'
import type { Product } from '@/lib/types'

const CATEGORY_LABELS: Record<string, string> = {
  uy: 'Uy-joy',
  mashina: 'Avtomobil',
  biznes: 'Biznes',
  depozit: 'Depozit',
  boshqa: 'Boshqa',
}

function formatAmount(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} mlrd`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} mln`
  return n.toLocaleString('uz')
}

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow border-slate-100 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-2 text-xs">
              {contractLabel(product.contract_type)}
            </Badge>
            <CardTitle className="text-base font-semibold text-slate-800 leading-snug">
              {product.name_uz}
            </CardTitle>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-1">{product.institution?.name_uz}</p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-slate-400 text-xs">Foyda stavkasi</span>
            <p className="font-semibold text-slate-800">
              {product.profit_rate_min}% – {product.profit_rate_max}%
            </p>
          </div>
          <div>
            <span className="text-slate-400 text-xs">Muddat</span>
            <p className="font-semibold text-slate-800">
              {product.term_min_months} – {product.term_max_months} oy
            </p>
          </div>
          <div>
            <span className="text-slate-400 text-xs">Miqdor</span>
            <p className="font-semibold text-slate-800">
              {formatAmount(product.min_amount)} – {formatAmount(product.max_amount)}
            </p>
          </div>
          <div>
            <span className="text-slate-400 text-xs">Kategoriya</span>
            <p className="font-semibold text-slate-800">
              {CATEGORY_LABELS[product.category] ?? product.category}
            </p>
          </div>
        </div>

        <div className="mt-auto flex gap-2">
          <Button render={<Link href={`/mahsulotlar/${product.id}`} />} size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-xs">
            Batafsil
          </Button>
          <Button size="sm" variant="outline" className="text-xs">Solishtir</Button>
        </div>
      </CardContent>
    </Card>
  )
}

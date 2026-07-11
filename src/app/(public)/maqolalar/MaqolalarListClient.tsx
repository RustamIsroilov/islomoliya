'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { useLocalize } from '@/lib/script-context'
import type { Article } from '@/lib/types'

export default function MaqolalarListClient({ articles }: { articles: Article[] }) {
  const t = useLocalize()

  return (
    <div className="space-y-5">
      {articles.map((a) => (
        <Card key={a.slug} className="hover:shadow-sm transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 mb-1">
              {a.tag && <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-200">{t(a.tag)}</Badge>}
              <span className="text-xs text-slate-400">{new Date(a.created_at).toLocaleDateString('uz')}</span>
            </div>
            <CardTitle className="text-base font-semibold text-slate-800 hover:text-emerald-600">
              <Link href={`/maqolalar/${a.slug}`}>{t(a.title_uz)}</Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link href={`/maqolalar/${a.slug}`} className="text-sm text-emerald-600 hover:underline">
              {t("O'qish")} →
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

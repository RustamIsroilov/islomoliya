import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export const metadata = {
  title: 'Islom moliyasi haqida maqolalar | islomoliya.uz',
  description: 'Murabaha, Ijarah, Mudarabah va boshqa islomiy moliya shartnomalari haqida bilimlar.',
}

const ARTICLES = [
  { slug: 'islom-moliya-nima', title: 'Islom moliyasi nima va u oddiy bankdan qanday farq qiladi?', tag: 'Asoslar', date: '2024-12-01' },
  { slug: 'murabaha-qanday-ishlaydi', title: 'Murabaha shartnomasi: uy xaridi uchun qanday ishlaydi?', tag: 'Murabaha', date: '2024-12-10' },
  { slug: 'ijarah-vs-ipoteka', title: 'Ijarah va an\'anaviy ipoteka: qaysi biri foydali?', tag: 'Ijarah', date: '2024-12-15' },
]

export default function MaqolalarPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Maqolalar</h1>
      <p className="text-slate-500 mb-8">Islomiy moliya dunyo va O&apos;zbekiston kontekstida</p>
      <div className="space-y-5">
        {ARTICLES.map((a) => (
          <Card key={a.slug} className="hover:shadow-sm transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-200">{a.tag}</Badge>
                <span className="text-xs text-slate-400">{a.date}</span>
              </div>
              <CardTitle className="text-base font-semibold text-slate-800 hover:text-emerald-600">
                <Link href={`/maqolalar/${a.slug}`}>{a.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link href={`/maqolalar/${a.slug}`} className="text-sm text-emerald-600 hover:underline">
                O&apos;qish →
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}

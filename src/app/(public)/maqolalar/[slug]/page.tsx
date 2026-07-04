import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import type { ReactNode } from 'react'

type Props = { params: Promise<{ slug: string }> }

// Hozircha statik maqolalar — keyinchalik Supabase'ga ko'chirish mumkin
const ARTICLES: Record<string, { title: string; tag: string; date: string; content: string }> = {
  'islom-moliya-nima': {
    title: 'Islom moliyasi nima va u oddiy bankdan qanday farq qiladi?',
    tag: 'Asoslar',
    date: '2024-12-01',
    content: `
Islom moliyasi — shariat (islom huquqi) qoidalariga asoslangan moliyaviy tizim. Asosiy farq: an'anaviy bankda pul o'ziga pul topadi (riba/foiz), islom moliyasida esa haqiqiy tovar yoki xizmat ayirboshlovi bo'ladi.

**Asosiy tamoyillar:**
- **Riba taqiqi** — foiz (ssuda foizi) to'lash va olish mutlaqo man etilgan
- **Gharar taqiqi** — ortiqcha noaniqlik va xavf-xatarli bitimlar taqiqlangan
- **Haqiqiy iqtisodiy faollik** — har bir moliyaviy bitim real tovar/xizmatga asoslanishi shart
- **Foyda va zarar taqsimlash** — risk ikki tomon o'rtasida adolatli taqsimlanadi

**Oddiy bank vs Islom banki:**

| | Oddiy bank | Islom banki |
|---|---|---|
| Asosi | Foiz (riba) | Foyda/zarar taqsimlash |
| Uy krediti | Ipoteka — foiz to'lanadi | Murabaha — foyda marjasi |
| Biznes | Kredit — foiz | Mudarabah/Musharaka |
| Depozit | Foiz olinadi | Foyda ulushi olinadi |

O'zbekistonda islom moliyasi hali rivojlanish bosqichida, ammo Ipak Yo'li Bank, Agrobank va boshqa muassasalar islomiy mahsulotlarni joriy qilishni boshlagan.
    `.trim(),
  },
  'murabaha-qanday-ishlaydi': {
    title: 'Murabaha shartnomasi: uy xaridi uchun qanday ishlaydi?',
    tag: 'Murabaha',
    date: '2024-12-10',
    content: `
Murabaha — eng keng tarqalgan islomiy moliya shartnomasi. Mohiyati: bank siz uchun tovarni sotib olib, unga foyda qo'shib sizga bo'lib-bo'lib to'lash sharti bilan beradi.

**Jarayon qanday ketadi:**

1. **Mijoz** — kerakli uy/mashina/tovarni topadi va bankka murojaat qiladi
2. **Bank** — tovarni sotuvchidan sotib oladi
3. **Bank → Mijoz** — tovarni belgilangan foyda marjasi bilan sotadi
4. **Mijoz** — summan oylik bo'lib to'laydi

**Misol:** 500 mln so'mlik uy, 22% yillik foyda, 10 yil muddat:
- Bank foydasi: 500 mln × 22% × 10 = 1,1 mlrd so'm
- Jami summa: 1,6 mlrd so'm
- Oylik to'lov: ~13,3 mln so'm

**Nima uchun bu riba emas?**
An'anaviy kreditda foiz vaqt o'tishi bilan o'sadi. Murabahadagi foyda esa shartnoma boshida aniq belgilanib, o'zgarmaydi. Bank haqiqiy sotuvchi sifatida tovar xatarini o'z zimmasiga oladi.
    `.trim(),
  },
  'ijarah-vs-ipoteka': {
    title: 'Ijarah va an\'anaviy ipoteka: qaysi biri foydali?',
    tag: 'Ijarah',
    date: '2024-12-15',
    content: `
Ijarah (ijara) — mulkni ma'lum muddat ijaraga berish va muddati tugagach sotib olish imkoniyati bilan. Bu an'anaviy ipotekaga o'xshash ko'rinsa-da, asosiy farqlar bor.

**Tafovutlar jadvali:**

| Mezon | Ipoteka | Ijarah |
|---|---|---|
| Huquqiy asos | Qarz + garov | Ijara shartnomasi |
| Mulk egasi | Mijoz (garov bilan) | Bank (ijaraga berganda) |
| Foiz/foyda | O'zgaruvchan yoki doimiy | Doimiy ijaraviy to'lov |
| Muddatidan oldin to'lash | Jarimalar bo'lishi mumkin | Odatda moslashuvchan |
| Riba | Bor | Yo'q |

**Ijarahning afzalliklari:**
- Mulk bank balansida, shuning uchun soliq afzalliklari bo'lishi mumkin
- To'lovlar barqaror, kutilmagan foiz o'sishi yo'q
- Shariat talablariga mos

**Kamchiliklari:**
- Ba'zan ipotekaga qaraganda qimmatroq
- Huquqiy tizim hali to'liq moslashmagan (O'zbekistonda)

islomoliya.uz kalkulyatoridan foydalanib, ikkala variant bo'yicha hisoblang va solishtiring.
    `.trim(),
  },
}

export async function generateStaticParams() {
  return Object.keys(ARTICLES).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = ARTICLES[slug]
  if (!article) return {}
  return {
    title: `${article.title} | islomoliya.uz`,
    description: article.content.slice(0, 160).replace(/[*#|]/g, ''),
  }
}

function parseTableRow(line: string): string[] {
  return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
}

const isTableSeparator = (line: string) => /^\|[\s\-:|]+\|$/.test(line)

function renderTable(lines: string[], key: number) {
  const [headerLine, , ...bodyLines] = lines
  const header = parseTableRow(headerLine)
  const rows = bodyLines.map(parseTableRow)
  return (
    <table key={key} className="w-full text-sm my-4 border-collapse">
      <thead>
        <tr className="border-b border-slate-200">
          {header.map((cell, i) => (
            <th key={i} className="text-left font-semibold text-slate-700 py-2 pr-4">{cell}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-slate-100">
            {row.map((cell, j) => (
              <td key={j} className="text-slate-600 py-2 pr-4">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function renderContent(text: string) {
  const lines = text.split('\n')
  const nodes: ReactNode[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i])
        i++
      }
      i--
      if (tableLines.length >= 2 && isTableSeparator(tableLines[1])) {
        nodes.push(renderTable(tableLines, i))
      }
      continue
    }

    if (line.startsWith('**') && line.endsWith('**')) {
      nodes.push(<h3 key={i} className="font-semibold text-slate-800 mt-5 mb-2">{line.slice(2, -2)}</h3>)
    } else if (line.startsWith('- ')) {
      nodes.push(<li key={i} className="ml-4 text-slate-600 list-disc">{line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}</li>)
    } else if (line === '') {
      nodes.push(<br key={i} />)
    } else {
      nodes.push(<p key={i} className="text-slate-600 leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>)
    }
  }

  return nodes
}

export default async function MaqolalarDetailPage({ params }: Props) {
  const { slug } = await params
  const article = ARTICLES[slug]
  if (!article) notFound()

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <div className="mb-2">
        <Link href="/maqolalar" className="text-sm text-slate-400 hover:text-emerald-600">← Maqolalar</Link>
      </div>
      <div className="flex items-center gap-2 mb-4 mt-4">
        <Badge variant="outline" className="text-emerald-600 border-emerald-200">{article.tag}</Badge>
        <span className="text-xs text-slate-400">{article.date}</span>
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8 leading-snug">{article.title}</h1>
      <div className="prose-sm space-y-1">
        {renderContent(article.content)}
      </div>
      <div className="mt-10 pt-8 border-t border-slate-100">
        <p className="text-sm text-slate-500 mb-4">Qo&apos;shimcha savollar yoki maqola bo&apos;yicha fikrlar?</p>
        <Link href="/aloqa" className="text-sm text-emerald-600 hover:underline font-medium">Biz bilan bog&apos;laning →</Link>
      </div>
    </main>
  )
}

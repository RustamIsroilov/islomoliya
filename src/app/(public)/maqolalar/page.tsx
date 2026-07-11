import { getArticles } from '@/lib/data'
import MaqolalarListClient from './MaqolalarListClient'

export const metadata = {
  title: 'Islom moliyasi haqida maqolalar | islomoliya.uz',
  description: 'Murabaha, Ijarah, Mudarabah va boshqa islomiy moliya shartnomalari haqida bilimlar.',
}

export default async function MaqolalarPage() {
  const articles = await getArticles()
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Maqolalar</h1>
      <p className="text-slate-500 mb-8">Islomiy moliya dunyo va O&apos;zbekiston kontekstida</p>
      <MaqolalarListClient articles={articles} />
    </main>
  )
}

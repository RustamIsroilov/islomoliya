import { getProducts } from '@/lib/data'
import MahsulotlarClient from './MahsulotlarClient'

export const metadata = {
  title: 'Islomiy moliya mahsulotlari | islomoliya.uz',
  description: 'O\'zbekistondagi barcha banklarning Murabaha, Ijarah va Mudarabah mahsulotlarini solishtiring.',
}

type Props = { searchParams: Promise<{ tur?: string }> }

export default async function MahsulotlarPage({ searchParams }: Props) {
  const [products, { tur }] = await Promise.all([getProducts(), searchParams])

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Islomiy moliya mahsulotlari</h1>
        <p className="text-slate-500">O&apos;zbekistondagi barcha muassasalarning shariat bo&apos;yicha mahsulotlari</p>
      </div>
      <MahsulotlarClient initialProducts={products} initialContract={tur} />
    </main>
  )
}

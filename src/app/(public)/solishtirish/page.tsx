import { getProducts } from '@/lib/data'
import SolishtirishClient from './SolishtirishClient'

export const metadata = {
  title: 'Mahsulotlarni solishtirish | islomoliya.uz',
  description: 'Islomiy moliya mahsulotlarini yonma-yon solishtiring va eng qulay shartlarni toping.',
}

export const revalidate = 60

export default async function SolishtirishPage() {
  const products = await getProducts()
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Mahsulotlarni solishtirish</h1>
      <p className="text-slate-500 mb-8">Bir nechta mahsulot tanlang va shartlarni yonma-yon ko&apos;ring</p>
      <SolishtirishClient products={products} />
    </main>
  )
}

import Calculator from '@/components/products/Calculator'

export const metadata = {
  title: 'Islomiy moliya kalkulyatori | islomoliya.uz',
  description: 'Murabaha va Ijarah bo\'yicha oylik to\'lovlarni hisoblang.',
}

export default function KalkulyatorPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Moliyalashtirish kalkulyatori</h1>
      <p className="text-slate-500 mb-8">Murabaha yoki Ijarah bo&apos;yicha oylik to&apos;lovlarni hisoblang</p>
      <Calculator />
    </main>
  )
}

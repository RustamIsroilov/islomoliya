'use client'

import Calculator from '@/components/products/Calculator'
import { useLocalize } from '@/lib/script-context'

export default function KalkulatorPageClient() {
  const t = useLocalize()
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('Moliyalashtirish kalkulyatori')}</h1>
      <p className="text-slate-500 mb-8">{t("Murabaha yoki Ijarah bo'yicha oylik to'lovlarni hisoblang")}</p>
      <Calculator />
    </main>
  )
}

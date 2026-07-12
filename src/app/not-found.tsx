'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useLocalize } from '@/lib/script-context'

export default function NotFound() {
  const t = useLocalize()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
      <div className="text-center max-w-md">
        <div className="text-7xl font-bold text-emerald-100 mb-2 select-none">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">{t('Sahifa topilmadi')}</h1>
        <p className="text-slate-500 mb-8">
          {t("Siz izlagan sahifa mavjud emas yoki ko'chirilgan bo'lishi mumkin.")}
        </p>
        <div className="flex gap-3 justify-center">
          <Button render={<Link href="/" />} className="bg-emerald-600 hover:bg-emerald-700">
            {t('Bosh sahifaga qaytish')}
          </Button>
          <Button render={<Link href="/mahsulotlar" />} variant="outline">
            {t('Mahsulotlar')}
          </Button>
        </div>
      </div>
    </div>
  )
}

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-white">
      <div className="text-center max-w-md">
        <div className="text-7xl font-bold text-emerald-100 mb-2 select-none">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">Sahifa topilmadi</h1>
        <p className="text-slate-500 mb-8">
          Siz izlagan sahifa mavjud emas yoki ko&apos;chirilgan bo&apos;lishi mumkin.
        </p>
        <div className="flex gap-3 justify-center">
          <Button render={<Link href="/" />} className="bg-emerald-600 hover:bg-emerald-700">
            Bosh sahifaga qaytish
          </Button>
          <Button render={<Link href="/mahsulotlar" />} variant="outline">
            Mahsulotlar
          </Button>
        </div>
      </div>
    </div>
  )
}

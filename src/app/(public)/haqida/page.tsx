import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Biz haqimizda | islomoliya.uz',
  description: 'islomoliya.uz — O\'zbekistondagi islomiy moliya mahsulotlarini taqqoslaydigan platforma.',
}

const TEAM = [
  { name: 'islomoliya.uz jamoasi', role: 'O\'zbekistondagi islomiy moliya sohasida ishlaydi', emoji: '👥' },
]

const VALUES = [
  { icon: '🕌', title: 'Shariat muvofiqlik', desc: 'Faqat to\'liq islom huquqiga mos mahsulotlar platformada joylashtiriladi' },
  { icon: '🔍', title: 'Shaffoflik', desc: 'Barcha shartlar ochiq — yashirin to\'lovlar va foizlar yo\'q' },
  { icon: '🤝', title: 'Mustaqillik', desc: 'Hech bir bankka bog\'liq emasmiz — ob\'ektiv taqqos' },
  { icon: '📱', title: 'Qulaylik', desc: 'Murakkab islomiy moliya tushunchalarini oddiy til bilan tushuntirish' },
]

export default function HaqidaPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Biz haqimizda</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          islomoliya.uz — O&apos;zbekistonda islomiy moliya mahsulotlarini bir joyda ko&apos;rish,
          solishtirish va topish imkonini beruvchi platforma.
        </p>
      </div>

      {/* Missiya */}
      <section className="mb-14">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-emerald-800 mb-3">Missiyamiz</h2>
          <p className="text-emerald-700 leading-relaxed">
            Har bir musulmon O&apos;zbekistonda halol, ribosiz moliyaviy mahsulotni osongina topa olsin.
            Banklar va MFOlar o&apos;z islomiy mahsulotlarini eng keng auditoriyaga yetkazsin.
          </p>
        </div>
      </section>

      {/* Qadriyatlar */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Qadriyatlarimiz</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {VALUES.map(v => (
            <Card key={v.title} className="border-slate-100">
              <CardContent className="pt-5 flex gap-4">
                <span className="text-2xl shrink-0">{v.icon}</span>
                <div>
                  <h3 className="font-semibold text-slate-800 mb-1">{v.title}</h3>
                  <p className="text-sm text-slate-500">{v.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Statistika */}
      <section className="mb-14 py-10 bg-slate-50 rounded-2xl text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-8">Platforma haqida</h2>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { n: '2024', label: 'Tashkil etilgan' },
            { n: '12+', label: 'Muassasalar' },
            { n: '100%', label: 'Bepul foydalanuvchilar uchun' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-emerald-600">{s.n}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <p className="text-slate-600 mb-4">Savollaringiz bormi? Biz bilan bog&apos;laning.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/aloqa" className="inline-flex items-center px-5 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
            Bog&apos;lanish
          </Link>
          <Link href="/b2b" className="inline-flex items-center px-5 py-2.5 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            B2B hamkorlik
          </Link>
        </div>
      </section>
    </main>
  )
}

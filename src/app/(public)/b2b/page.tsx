import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import B2BContactForm from './B2BContactForm'

export const metadata = {
  title: 'B2B API hamkorlik | islomoliya.uz',
  description: 'Banklar, MFOlar va lizinq kompaniyalari uchun islomiy moliya ma\'lumotlar API\'si.',
}

const PLANS = [
  {
    name: 'Starter',
    price: 49,
    requests: '1 000',
    features: ['Barcha mahsulotlar', 'JSON format', 'Email qo\'llab-quvvatlash', 'Oylik yangilanish'],
    color: 'slate',
    recommended: false,
  },
  {
    name: 'Pro',
    price: 149,
    requests: '10 000',
    features: ['Barcha mahsulotlar + institutlar', 'Webhook bildirishnomalar', 'Prioritet qo\'llab-quvvatlash', 'Haftalik yangilanish'],
    color: 'emerald',
    recommended: true,
  },
  {
    name: 'Premium',
    price: 399,
    requests: 'Cheksiz',
    features: ['To\'liq API kirish', 'Maxsus integratsiya', 'Dedicated manager', 'Real-time yangilanish'],
    color: 'teal',
    recommended: false,
  },
]

const USE_CASES = [
  { icon: '🏦', title: 'Banklar', desc: 'Raqobatchilar tahlili va mahsulot pozitsiyasini kuzatish' },
  { icon: '📊', title: 'Audit firmalar', desc: 'Shariat muvofiqligini tekshirish uchun ma\'lumot bazasi' },
  { icon: '💻', title: 'Fintech startaplar', desc: 'Islomiy moliya kalkulyatori va agregator ilovalar qurish' },
  { icon: '🔍', title: 'Tadqiqot markazlari', desc: 'Islomiy moliya bozori tahlili va hisobotlar' },
]

export default function B2BPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-emerald-900 py-20 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            B2B API
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
            Islomiy moliya ma&apos;lumotlarini{' '}
            <span className="text-emerald-400">API orqali</span> oling
          </h1>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            O&apos;zbekistondagi barcha islomiy moliya mahsulotlari — strukturlangan JSON format,
            real-time yangilanishlar, ishonchli SLA.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-white">
                Bepul sinab ko&apos;ring
              </Button>
            </a>
            <a href="#plans">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Narxlar
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* API example */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-bold text-white mb-6 text-center">Bir qator kod — barcha ma&apos;lumot</h2>
          <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border-b border-slate-700">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-400 text-xs ml-2">terminal</span>
            </div>
            <pre className="p-5 text-sm overflow-x-auto text-slate-300 leading-relaxed">
{`curl https://islomoliya.uz/api/v1/data \\
  -H "x-api-key: YOUR_API_KEY"

# Javob:
{
  "meta": { "plan": "pro", "count": 24 },
  "data": [
    {
      "id": "...",
      "name_uz": "Murabaha — Uy xaridi",
      "contract_type": "murabaha",
      "profit_rate_min": 18,
      "profit_rate_max": 24,
      "term_max_months": 120,
      "institution": {
        "name_uz": "Ipak Yo'li Bank",
        "type": "bank"
      }
    },
    ...
  ]
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Kim foydalanadi?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {USE_CASES.map(u => (
              <div key={u.title} className="text-center p-5 rounded-xl border border-slate-100 hover:border-emerald-100 hover:shadow-sm transition-all">
                <div className="text-3xl mb-3">{u.icon}</div>
                <h3 className="font-semibold text-slate-800 mb-1">{u.title}</h3>
                <p className="text-sm text-slate-500">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-16 px-4 bg-slate-50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">Tarif rejalari</h2>
          <p className="text-slate-500 text-center mb-10">Oylik obuna · USD · Soliq kiritilmagan</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {PLANS.map(p => (
              <Card key={p.name} className={`relative flex flex-col ${p.recommended ? 'border-emerald-400 shadow-lg shadow-emerald-100' : 'border-slate-100'}`}>
                {p.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-emerald-600 text-white text-xs">Tavsiya etiladi</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg text-slate-800">{p.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-slate-900">${p.price}</span>
                    <span className="text-slate-400 text-sm">/oy</span>
                  </div>
                  <p className="text-sm text-slate-500">{p.requests} so&apos;rov/oy</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                  <ul className="space-y-2">
                    {p.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="mt-auto block">
                    <Button className={`w-full ${p.recommended ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}
                      variant={p.recommended ? 'default' : 'outline'}>
                      Boshlash
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">Bog&apos;lanish</h2>
          <p className="text-slate-500 text-center mb-8">Savollaringiz bo&apos;lsa yoki bepul sinov kalit so&apos;rasangiz</p>
          <B2BContactForm />
        </div>
      </section>
    </main>
  )
}

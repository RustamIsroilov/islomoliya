import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getFeaturedProducts, getInstitutionCount, getProductCount } from '@/lib/data'
import ProductCard from '@/components/products/ProductCard'

export const revalidate = 60

const CONTRACT_INFO = [
  { type: 'Murabaha', icon: '🏠', desc: 'Bank aktiv narxiga foyda qo\'shib, bo\'lib-bo\'lib to\'lattiradi. Uy, mashina yoki biznes uchun.', href: '/mahsulotlar?tur=murabaha' },
  { type: 'Ijarah', icon: '🔑', desc: 'Ijara asosida moliyalashtirish. Muddati tugagach aktiv mijozga o\'tishi mumkin.', href: '/mahsulotlar?tur=ijarah' },
  { type: 'Mudarabah', icon: '📈', desc: 'Hamkorlikdagi investitsiya. Foyda kelishilgan nisbatda taqsimlanadi.', href: '/mahsulotlar?tur=mudarabah' },
]

export default async function HomePage() {
  const [featuredProducts, institutionCount, productCount] = await Promise.all([
    getFeaturedProducts(6),
    getInstitutionCount(),
    getProductCount(),
  ])

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0">
            O&apos;zbekistondagi #1 islomiy moliya agregatori
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-5">
            Islomiy moliya mahsulotlarini{' '}
            <span className="text-emerald-600">solishtiring</span> va eng qulay shartlarni toping
          </h1>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            Murabaha, Ijarah, Mudarabah — barcha banklarning islomiy mahsulotlari bir joyda.
            Riba yo&apos;q, 100% shariatga mos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button render={<Link href="/mahsulotlar" />} size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              Mahsulotlarni ko&apos;rish
            </Button>
            <Button render={<Link href="/kalkulator" />} size="lg" variant="outline">
              Kalkulator
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 border-y border-slate-100 bg-white">
        <div className="mx-auto max-w-4xl px-4 grid grid-cols-3 gap-6 text-center">
          {[
            { value: `${institutionCount}+`, label: 'Moliya muassasalari' },
            { value: `${productCount}+`, label: 'Mahsulotlar' },
            { value: '100%', label: 'Shariatga mos' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-emerald-600">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Shartnoma turlari */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">Moliyalashtirish turlari</h2>
          <p className="text-slate-500 text-center mb-10">Ehtiyojingizga mos islomiy moliya modelini tanlang</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {CONTRACT_INFO.map(c => (
              <Card key={c.type} className="hover:shadow-md transition-shadow border-slate-100">
                <CardHeader>
                  <div className="text-3xl mb-2">{c.icon}</div>
                  <CardTitle className="text-lg text-slate-800">{c.type}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500 mb-4">{c.desc}</p>
                  <Link href={c.href} className="text-sm font-medium text-emerald-600 hover:underline">
                    Mahsulotlarni ko&apos;rish →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/instrumentlar"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:underline"
            >
              Barcha islom moliya instrumentlari (Sukuk, Takaful, Vaqf, Salam…) →
            </Link>
          </div>
        </div>
      </section>

      {/* So'nggi mahsulotlar */}
      {featuredProducts.length > 0 && (
        <section className="py-16 px-4 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Mavjud mahsulotlar</h2>
                <p className="text-slate-500 text-sm">Eng so&apos;nggi qo&apos;shilgan islomiy moliya takliflari</p>
              </div>
              <Link href="/mahsulotlar" className="text-sm font-medium text-emerald-600 hover:underline hidden sm:block">
                Barchasini ko&apos;rish →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="mt-6 text-center sm:hidden">
              <Link href="/mahsulotlar" className="text-sm font-medium text-emerald-600 hover:underline">
                Barchasini ko&apos;rish →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Nima uchun islomoliya.uz */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Nima uchun islomoliya.uz?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🔍', title: 'Bir joyda', desc: 'Barcha bank va MFOlarning islomiy mahsulotlari bitta saytda' },
              { icon: '⚖️', title: 'Solishtirish', desc: 'Turli shartlarni yonma-yon solishtirib eng qulay varianti tanlang' },
              { icon: '🧮', title: 'Kalkulator', desc: 'Oylik to\'lov va jami summani oldindan hisoblang' },
              { icon: '✅', title: 'Shariat', desc: '100% riba yo\'q, fiqh qoidalariga mos barcha mahsulotlar' },
            ].map(f => (
              <div key={f.title} className="text-center">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-slate-800 mb-1">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-emerald-600">
        <div className="mx-auto max-w-2xl text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Bank yoki MFO siz uchun to&apos;g&apos;ri shartlarni taklif qilsin</h2>
          <p className="text-emerald-100 mb-6">Ariza qoldiring — mutaxassislarimiz eng mos variantni tanlashda yordam beradi</p>
          <Button render={<Link href="/mahsulotlar" />} size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
            Bepul ariza berish
          </Button>
        </div>
      </section>
    </main>
  )
}

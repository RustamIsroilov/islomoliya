import Link from 'next/link'

const links = {
  mahsulotlar: [
    { href: '/mahsulotlar?tur=murabaha', label: 'Murabaha' },
    { href: '/mahsulotlar?tur=ijarah', label: 'Ijarah' },
    { href: '/mahsulotlar?tur=mudarabah', label: 'Mudarabah' },
    { href: '/solishtirish', label: 'Solishtirish' },
  ],
  foydali: [
    { href: '/kalkulator', label: 'Kalkulator' },
    { href: '/maqolalar', label: 'Maqolalar' },
    { href: '/maqolalar/islom-moliya-nima', label: 'Islom moliyasi nima?' },
  ],
  kompaniya: [
    { href: '/haqida', label: 'Biz haqimizda' },
    { href: '/aloqa', label: 'Aloqa' },
    { href: '/b2b', label: 'B2B hamkorlik' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">
                IO
              </div>
              <span className="font-bold text-emerald-700 text-lg">
                islomoliya<span className="text-slate-400 font-normal">.uz</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              O&apos;zbekistondagi islomiy moliya mahsulotlarini solishtiring va eng qulay shartlarni toping.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Исломий молия маҳсулотларини солиштиринг ва энг қулай шартларни топинг.
            </p>
          </div>

          {/* Mahsulotlar */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Mahsulotlar</h3>
            <ul className="space-y-2">
              {links.mahsulotlar.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Foydali */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Foydali</h3>
            <ul className="space-y-2">
              {links.foydali.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kompaniya */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Kompaniya</h3>
            <ul className="space-y-2">
              {links.kompaniya.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">
          <p>© 2024 islomoliya.uz — Barcha huquqlar himoyalangan</p>
          <div className="flex gap-4">
            <Link href="/maxfiylik" className="hover:text-emerald-600">Maxfiylik siyosati</Link>
            <Link href="/shartlar" className="hover:text-emerald-600">Foydalanish shartlari</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

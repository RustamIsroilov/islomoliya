import AloqaForm from './AloqaForm'

export const metadata = {
  title: 'Aloqa | islomoliya.uz',
  description: 'islomoliya.uz bilan bog\'laning — savollar, takliflar yoki hamkorlik.',
}

const CONTACTS = [
  { icon: '📧', label: 'Email', value: 'info@islomoliya.uz', href: 'mailto:info@islomoliya.uz' },
  { icon: '💬', label: 'Telegram', value: '@islomoliya', href: 'https://t.me/islomoliya' },
  { icon: '🌐', label: 'Veb-sayt', value: 'islomoliya.uz', href: 'https://islomoliya.uz' },
]

export default function AloqaPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">Aloqa</h1>
        <p className="text-slate-500 text-lg">Savol, taklif yoki hamkorlik bo&apos;yicha murojaat qiling</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Form */}
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-5">Xabar yuborish</h2>
          <AloqaForm />
        </div>

        {/* Contact info */}
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-5">Murojaat qilish usullari</h2>
          <div className="space-y-4 mb-8">
            {CONTACTS.map(c => (
              <a key={c.label} href={c.href}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-emerald-200 hover:shadow-sm transition-all group"
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer">
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <p className="text-xs text-slate-400">{c.label}</p>
                  <p className="font-medium text-slate-800 group-hover:text-emerald-600 transition-colors">{c.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100">
            <h3 className="font-semibold text-emerald-800 mb-2">🏦 Bank / MFO hamkorligi</h3>
            <p className="text-sm text-emerald-700 mb-3">
              O&apos;z islomiy mahsulotlaringizni platformaga qo&apos;shmoqchimisiz?
            </p>
            <a href="/b2b" className="text-sm font-medium text-emerald-600 hover:underline">
              B2B sahifasiga o&apos;tish →
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

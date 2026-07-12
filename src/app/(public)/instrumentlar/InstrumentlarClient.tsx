'use client'

import Link from 'next/link'
import { useLocalize } from '@/lib/script-context'
import type { InstrumentGroup } from '@/lib/instruments'

export default function InstrumentlarClient({ groups, total }: { groups: InstrumentGroup[]; total: number }) {
  const t = useLocalize()

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      {/* Sarlavha */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">{t('Islom moliya instrumentlari')}</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          {t("Shariatga muvofiq moliya vositalari maqsadiga ko'ra olti guruhga bo'linadi.")}
          {' '}{t('Quyida')} {total} {t("ta asosiy instrument va ularning qisqacha ta'rifi keltirilgan.")}
        </p>
      </div>

      {/* Guruhlar */}
      <div className="grid md:grid-cols-2 gap-6">
        {groups.map((group) => (
          <section
            key={group.slug}
            className={`rounded-2xl border ${group.accent.border} ${group.accent.bg} p-5`}
          >
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className={`h-2.5 w-2.5 rounded-full ${group.accent.dot}`} />
                <h2 className={`text-lg font-bold ${group.accent.text}`}>{t(group.name_uz)}</h2>
              </div>
              <p className="text-sm text-slate-500">{t(group.desc_uz)}</p>
            </div>

            <ul className="space-y-2">
              {group.instruments.map((ins) => (
                <li key={ins.slug}>
                  <Link
                    href={`/mahsulotlar?tur=${ins.slug}`}
                    className="block rounded-xl bg-white/70 hover:bg-white border border-white hover:border-slate-200 transition-colors p-3 group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800 text-sm">{t(ins.name_uz)}</span>
                      <span className="text-slate-300 group-hover:text-slate-500 text-xs transition-colors">
                        {t('Mahsulotlar')} →
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t(ins.short_uz)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Izoh */}
      <div className="mt-10 rounded-xl border border-emerald-100 bg-emerald-50/60 p-5 flex gap-3">
        <span className="text-emerald-600 text-xl">ℹ️</span>
        <div>
          <p className="text-sm font-medium text-emerald-800 mb-1">{t('Eslatma')}</p>
          <p className="text-sm text-emerald-700 leading-relaxed">
            {t("Barcha instrumentlar riba (foiz), g'arar (haddan ortiq noaniqlik) va maysir (qimor) elementlaridan xoli bo'lishi shart. Har bir mahsulot tegishli muassasaning shariat kengashi tomonidan tasdiqlanadi.")}
          </p>
        </div>
      </div>
    </main>
  )
}

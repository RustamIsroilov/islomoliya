'use client'

import { useLocalize } from '@/lib/script-context'

export default function ShartlarPageClient() {
  const t = useLocalize()

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('Foydalanish shartlari')}</h1>
      <p className="text-sm text-slate-400 mb-8">{t('Oxirgi yangilanish: 2026-yil')}</p>

      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t('1. Platforma haqida')}</h2>
          <p>
            {t('islomoliya.uz — banklar va moliya tashkilotlarining islomiy moliya mahsulotlarini solishtirish va tanlash imkonini beruvchi axborot platformasi. Biz bank yoki moliya tashkiloti emasmiz va kredit/moliyalashtirish qarorini qabul qilmaymiz.')}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t("2. Ma'lumotlarning aniqligi")}</h2>
          <p>
            {t("Saytdagi mahsulot shartlari (foyda stavkasi, muddat, summa) hamkor tashkilotlar tomonidan taqdim etiladi va vaqti-vaqti bilan o'zgarishi mumkin. Yakuniy shartlar uchun tegishli bank yoki MFO bilan bevosita bog'laning.")}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t('3. Ariza yuborish')}</h2>
          <p>
            {t("Sayt orqali ariza yuborish shartnoma tuzish majburiyatini anglatmaydi. Arizangiz tegishli tashkilotga yuboriladi, qaror esa to'liq o'sha tashkilot ixtiyorida.")}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t('4. Javobgarlik')}</h2>
          <p>
            {t("islomoliya.uz saytdagi ma'lumotlar asosida qabul qilingan moliyaviy qarorlar uchun javobgar emas. Har qanday moliyaviy qaror qabul qilishdan oldin mustaqil maslahat olishni tavsiya qilamiz.")}
          </p>
        </section>
      </div>
    </main>
  )
}

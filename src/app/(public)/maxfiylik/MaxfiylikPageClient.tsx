'use client'

import { useLocalize } from '@/lib/script-context'

export default function MaxfiylikPageClient() {
  const t = useLocalize()

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('Maxfiylik siyosati')}</h1>
      <p className="text-sm text-slate-400 mb-8">{t("Oxirgi yangilanish: 2026-yil")}</p>

      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t("1. Qanday ma'lumotlarni to'playmiz")}</h2>
          <p>
            {t("Mahsulotga ariza yoki bog'lanish formasini to'ldirganda F.I.Sh., telefon raqami, email, kompaniya nomi va so'ralayotgan summa kabi ma'lumotlarni to'playmiz. Bu ma'lumotlar faqat siz o'zingiz kiritgan holatda saqlanadi.")}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t("2. Ma'lumotlardan qanday foydalanamiz")}</h2>
          <p>
            {t("To'plangan ma'lumotlar faqat siz tanlagan bank yoki MFO bilan bog'lanish, arizangizni ko'rib chiqish va sizga xizmat ko'rsatish maqsadida ishlatiladi. Ma'lumotlaringiz uchinchi shaxslarga reklama maqsadida sotilmaydi.")}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t("3. Ma'lumotlarni saqlash")}</h2>
          <p>
            {t("Ma'lumotlar shifrlangan bazada saqlanadi va faqat vakolatli xodimlar tomonidan ko'rish mumkin.")}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">{t('4. Sizning huquqlaringiz')}</h2>
          <p>
            {t("Istalgan vaqtda o'z ma'lumotlaringizni o'chirishni yoki tuzatishni so'rashingiz mumkin — buning uchun")}{' '}
            <a href="/aloqa" className="text-emerald-600 hover:underline">{t('Aloqa')}</a> {t('sahifasi orqali murojaat qiling.')}
          </p>
        </section>
      </div>
    </main>
  )
}

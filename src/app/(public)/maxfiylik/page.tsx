export const metadata = {
  title: 'Maxfiylik siyosati | islomoliya.uz',
  description: 'islomoliya.uz saytida shaxsiy ma\'lumotlarni qanday to\'playmiz va ishlatamiz.',
}

export default function MaxfiylikPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Maxfiylik siyosati</h1>
      <p className="text-sm text-slate-400 mb-8">Oxirgi yangilanish: 2026-yil</p>

      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">1. Qanday ma&apos;lumotlarni to&apos;playmiz</h2>
          <p>
            Mahsulotga ariza yoki bog&apos;lanish formasini to&apos;ldirganda F.I.Sh., telefon raqami,
            email, kompaniya nomi va so&apos;ralayotgan summa kabi ma&apos;lumotlarni to&apos;playmiz.
            Bu ma&apos;lumotlar faqat siz o&apos;zingiz kiritgan holatda saqlanadi.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">2. Ma&apos;lumotlardan qanday foydalanamiz</h2>
          <p>
            To&apos;plangan ma&apos;lumotlar faqat siz tanlagan bank yoki MFO bilan bog&apos;lanish,
            arizangizni ko&apos;rib chiqish va sizga xizmat ko&apos;rsatish maqsadida ishlatiladi.
            Ma&apos;lumotlaringiz uchinchi shaxslarga reklama maqsadida sotilmaydi.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">3. Ma&apos;lumotlarni saqlash</h2>
          <p>
            Ma&apos;lumotlar shifrlangan bazada saqlanadi va faqat vakolatli xodimlar tomonidan
            ko&apos;rish mumkin.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">4. Sizning huquqlaringiz</h2>
          <p>
            Istalgan vaqtda o&apos;z ma&apos;lumotlaringizni o&apos;chirishni yoki tuzatishni so&apos;rashingiz
            mumkin — buning uchun <a href="/aloqa" className="text-emerald-600 hover:underline">Aloqa</a> sahifasi
            orqali murojaat qiling.
          </p>
        </section>
      </div>
    </main>
  )
}

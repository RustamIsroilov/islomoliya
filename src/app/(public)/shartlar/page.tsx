export const metadata = {
  title: 'Foydalanish shartlari | islomoliya.uz',
  description: 'islomoliya.uz saytidan foydalanish qoidalari.',
}

export default function ShartlarPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Foydalanish shartlari</h1>
      <p className="text-sm text-slate-400 mb-8">Oxirgi yangilanish: 2026-yil</p>

      <div className="space-y-6 text-slate-600 leading-relaxed">
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">1. Platforma haqida</h2>
          <p>
            islomoliya.uz — banklar va moliya tashkilotlarining islomiy moliya mahsulotlarini
            solishtirish va tanlash imkonini beruvchi axborot platformasi. Biz bank yoki
            moliya tashkiloti emasmiz va kredit/moliyalashtirish qarorini qabul qilmaymiz.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">2. Ma&apos;lumotlarning aniqligi</h2>
          <p>
            Saytdagi mahsulot shartlari (foyda stavkasi, muddat, summa) hamkor tashkilotlar
            tomonidan taqdim etiladi va vaqti-vaqti bilan o&apos;zgarishi mumkin. Yakuniy shartlar
            uchun tegishli bank yoki MFO bilan bevosita bog&apos;laning.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">3. Ariza yuborish</h2>
          <p>
            Sayt orqali ariza yuborish shartnoma tuzish majburiyatini anglatmaydi. Arizangiz
            tegishli tashkilotga yuboriladi, qaror esa to&apos;liq o&apos;sha tashkilot ixtiyorida.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-800 mb-2">4. Javobgarlik</h2>
          <p>
            islomoliya.uz saytdagi ma&apos;lumotlar asosida qabul qilingan moliyaviy qarorlar
            uchun javobgar emas. Har qanday moliyaviy qaror qabul qilishdan oldin mustaqil
            maslahat olishni tavsiya qilamiz.
          </p>
        </section>
      </div>
    </main>
  )
}

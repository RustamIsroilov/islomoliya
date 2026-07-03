import type { ContractType } from '@/lib/types'

/**
 * Islom moliya instrumentlari tasnifi.
 *
 * Manba: "Islom moliya instrumentlari" tasnif sxemasi — 6 guruh, 20 instrument.
 * Bu fayl yagona haqiqat manbai: contract turi nomlari (CONTRACT_LABELS),
 * /instrumentlar sahifasi va mahsulot filtrlari shu yerdan oziqlanadi.
 */

export interface Instrument {
  /** ContractType slug (mahsulotlarda ishlatiladi) */
  slug: ContractType
  name_uz: string
  name_ru: string
  /** Bir qatorli ta'rif */
  short_uz: string
}

export interface InstrumentGroup {
  slug: string
  name_uz: string
  name_ru: string
  desc_uz: string
  /** Tailwind accent ranglari (guruh kartasi uchun) */
  accent: {
    bg: string
    border: string
    text: string
    dot: string
  }
  instruments: Instrument[]
}

export const INSTRUMENT_GROUPS: InstrumentGroup[] = [
  {
    slug: 'sheriklik',
    name_uz: 'Sheriklikka asoslangan',
    name_ru: 'На основе партнёрства',
    desc_uz: 'Kapital va foyda/zararni ulush asosida taqsimlash modellari',
    accent: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', dot: 'bg-violet-500' },
    instruments: [
      { slug: 'musharaka', name_uz: 'Musharaka', name_ru: 'Мушарака', short_uz: "Ikki yoki undan ortiq tomon kapital qo'shadi; foyda va zarar ulush asosida taqsimlanadi." },
      { slug: 'kamayuvchi_musharaka', name_uz: 'Kamayuvchi musharaka', name_ru: 'Уменьшающаяся мушарака', short_uz: "Bank ulushi asta-sekin mijozga sotiladi; oxirida mulk to'liq mijozniki bo'ladi." },
      { slug: 'mudarabah', name_uz: 'Mudaraba', name_ru: 'Мудараба', short_uz: 'Bir tomon kapital, ikkinchisi mehnat/boshqaruv beradi; foyda kelishilgan nisbatda.' },
    ],
  },
  {
    slug: 'savdo',
    name_uz: 'Savdo va aktivga asoslangan',
    name_ru: 'На основе торговли и активов',
    desc_uz: "Aktiv oldi-sotdisiga asoslangan moliyalashtirish shartnomalari",
    accent: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    instruments: [
      { slug: 'murabaha', name_uz: 'Murabaha', name_ru: 'Мурабаха', short_uz: "Bank aktivni sotib olib, foyda qo'shilgan narxda bo'lib-bo'lib sotadi." },
      { slug: 'salam', name_uz: 'Salam', name_ru: 'Салам', short_uz: 'Tovar narxi oldindan to\'lanadi, yetkazib berish keyin amalga oshiriladi.' },
      { slug: 'istisna', name_uz: 'Istisno', name_ru: 'Истисна', short_uz: "Buyurtma asosida ishlab chiqarish yoki qurilishni bosqichma-bosqich moliyalash." },
      { slug: 'musavama', name_uz: 'Musavama', name_ru: 'Мусавама', short_uz: 'Tannarxi oshkor qilinmagan oddiy oldi-sotdi shartnomasi.' },
      { slug: 'tavarruq', name_uz: 'Tavarruq', name_ru: 'Таваррук', short_uz: "Likvidlik olish uchun aktivni sotib olib, uchinchi shaxsga qayta sotish." },
    ],
  },
  {
    slug: 'xizmat',
    name_uz: "Xizmat ko'rsatish va agentlik",
    name_ru: 'Услуги и агентство',
    desc_uz: 'Vakillik, kafillik va vositachilik shartnomalari',
    accent: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', dot: 'bg-sky-500' },
    instruments: [
      { slug: 'vakola', name_uz: 'Vakola', name_ru: 'Вакала', short_uz: "Vakillik — bank mijoz nomidan kelishilgan haq evaziga ish bajaradi." },
      { slug: 'kafola', name_uz: 'Kafola', name_ru: 'Кафала', short_uz: 'Kafillik — uchinchi tomon majburiyat bajarilishiga kafolat beradi.' },
      { slug: 'havola', name_uz: 'Havola', name_ru: 'Хавала', short_uz: "Qarz yoki pul o'tkazmasini bir shaxsdan boshqasiga o'tkazish." },
      { slug: 'juala', name_uz: "Ju'ala", name_ru: 'Джуала', short_uz: "Ma'lum natija uchun mukofot (komissiya) to'lash shartnomasi." },
    ],
  },
  {
    slug: 'ijtimoiy',
    name_uz: 'Ijtimoiy va xayriya',
    name_ru: 'Социальные и благотворительные',
    desc_uz: 'Foizsiz va xayriya asosidagi ijtimoiy moliya vositalari',
    accent: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500' },
    instruments: [
      { slug: 'qard_hasan', name_uz: 'Qarzul hasan', name_ru: 'Кард аль-хасан', short_uz: "Foizsiz, savob niyatidagi qarz; faqat asosiy summa qaytariladi." },
      { slug: 'zakot', name_uz: 'Zakot', name_ru: 'Закят', short_uz: 'Boylikning shariat belgilagan ulushini muhtojlarga berish (farz).' },
      { slug: 'vaqf', name_uz: 'Vaqf', name_ru: 'Вакф', short_uz: "Mol-mulkni doimiy xayriya maqsadida vaqf qilish." },
      { slug: 'sadaqa', name_uz: 'Sadaqa', name_ru: 'Садака', short_uz: 'Ixtiyoriy xayriya ehsoni.' },
    ],
  },
  {
    slug: 'kapital',
    name_uz: 'Kapital bozori va himoya',
    name_ru: 'Рынок капитала и защита',
    desc_uz: 'Investitsiya qog\'ozlari va islomiy sug\'urta',
    accent: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500' },
    instruments: [
      { slug: 'sukuk', name_uz: 'Sukuk', name_ru: 'Сукук', short_uz: "Islomiy obligatsiya — real aktivga asoslangan investitsiya guvohnomasi." },
      { slug: 'takaful', name_uz: 'Takaful', name_ru: 'Такафул', short_uz: "Islomiy sug'urta — a'zolarning o'zaro yordam jamg'armasi." },
    ],
  },
  {
    slug: 'ijara',
    name_uz: 'Ijaraga asoslangan',
    name_ru: 'На основе аренды',
    desc_uz: 'Aktivdan foydalanish huquqini ijaraga berish (lizing) modellari',
    accent: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', dot: 'bg-teal-500' },
    instruments: [
      { slug: 'ijarah', name_uz: 'Ijara', name_ru: 'Иджара', short_uz: 'Aktivdan foydalanish huquqini ijaraga berish (lizing).' },
      { slug: 'ijara_muntahiya', name_uz: 'Ijara muntahiya bittamlik', name_ru: 'Иджара мунтахия биттамлик', short_uz: "Ijara muddati tugagach aktiv mijoz mulkiga o'tadigan lizing." },
    ],
  },
]

/** Barcha instrumentlar tekis ro'yxat */
export const ALL_INSTRUMENTS: Instrument[] = INSTRUMENT_GROUPS.flatMap(g => g.instruments)

/** slug → o'zbekcha nom (CONTRACT_LABELS — barcha joyda ishlatiladi) */
export const CONTRACT_LABELS: Record<string, string> = Object.fromEntries(
  ALL_INSTRUMENTS.map(i => [i.slug, i.name_uz]),
)

/** slug → instrument obyekti */
export const INSTRUMENT_BY_SLUG: Record<string, Instrument> = Object.fromEntries(
  ALL_INSTRUMENTS.map(i => [i.slug, i]),
)

/** contract turi nomini qaytaradi (topilmasa slug o'zini) */
export function contractLabel(slug: string): string {
  return CONTRACT_LABELS[slug] ?? slug
}

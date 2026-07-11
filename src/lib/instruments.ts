import type { ContractType } from '@/lib/types'

/**
 * Islom moliya instrumentlari tasnifi.
 *
 * Manba: "Islom moliya instrumentlari" tasnif sxemasi — 6 guruh, 20 instrument.
 * Bu fayl standart (fallback) matnlar va guruh strukturasini beradi; admin
 * panelda tahrirlangan nom/tavsif bo'lsa, data.ts shu yerdagi qiymatlarni DB
 * bilan almashtiradi. contract turi nomlari (CONTRACT_LABELS),
 * /instrumentlar sahifasi va mahsulot filtrlari shu yerdan oziqlanadi.
 */

export interface InstrumentDef {
  /** ContractType slug (mahsulotlarda ishlatiladi) */
  slug: ContractType
  name_uz: string
  /** Bir qatorli ta'rif */
  short_uz: string
}

export interface InstrumentGroup {
  slug: string
  name_uz: string
  desc_uz: string
  /** Tailwind accent ranglari (guruh kartasi uchun) */
  accent: {
    bg: string
    border: string
    text: string
    dot: string
  }
  instruments: InstrumentDef[]
}

export const INSTRUMENT_GROUPS: InstrumentGroup[] = [
  {
    slug: 'sheriklik',
    name_uz: 'Sheriklikka asoslangan',
    desc_uz: 'Kapital va foyda/zararni ulush asosida taqsimlash modellari',
    accent: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', dot: 'bg-violet-500' },
    instruments: [
      { slug: 'musharaka', name_uz: 'Musharaka', short_uz: "Ikki yoki undan ortiq tomon kapital qo'shadi; foyda va zarar ulush asosida taqsimlanadi." },
      { slug: 'kamayuvchi_musharaka', name_uz: 'Kamayuvchi musharaka', short_uz: "Bank ulushi asta-sekin mijozga sotiladi; oxirida mulk to'liq mijozniki bo'ladi." },
      { slug: 'mudarabah', name_uz: 'Mudaraba', short_uz: 'Bir tomon kapital, ikkinchisi mehnat/boshqaruv beradi; foyda kelishilgan nisbatda.' },
    ],
  },
  {
    slug: 'savdo',
    name_uz: 'Savdo va aktivga asoslangan',
    desc_uz: "Aktiv oldi-sotdisiga asoslangan moliyalashtirish shartnomalari",
    accent: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    instruments: [
      { slug: 'murabaha', name_uz: 'Murabaha', short_uz: "Bank aktivni sotib olib, foyda qo'shilgan narxda bo'lib-bo'lib sotadi." },
      { slug: 'salam', name_uz: 'Salam', short_uz: 'Tovar narxi oldindan to\'lanadi, yetkazib berish keyin amalga oshiriladi.' },
      { slug: 'istisna', name_uz: 'Istisno', short_uz: "Buyurtma asosida ishlab chiqarish yoki qurilishni bosqichma-bosqich moliyalash." },
      { slug: 'musavama', name_uz: 'Musavama', short_uz: 'Tannarxi oshkor qilinmagan oddiy oldi-sotdi shartnomasi.' },
      { slug: 'tavarruq', name_uz: 'Tavarruq', short_uz: "Likvidlik olish uchun aktivni sotib olib, uchinchi shaxsga qayta sotish." },
    ],
  },
  {
    slug: 'xizmat',
    name_uz: "Xizmat ko'rsatish va agentlik",
    desc_uz: 'Vakillik, kafillik va vositachilik shartnomalari',
    accent: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', dot: 'bg-sky-500' },
    instruments: [
      { slug: 'vakola', name_uz: 'Vakola', short_uz: "Vakillik — bank mijoz nomidan kelishilgan haq evaziga ish bajaradi." },
      { slug: 'kafola', name_uz: 'Kafola', short_uz: 'Kafillik — uchinchi tomon majburiyat bajarilishiga kafolat beradi.' },
      { slug: 'havola', name_uz: 'Havola', short_uz: "Qarz yoki pul o'tkazmasini bir shaxsdan boshqasiga o'tkazish." },
      { slug: 'juala', name_uz: "Ju'ala", short_uz: "Ma'lum natija uchun mukofot (komissiya) to'lash shartnomasi." },
    ],
  },
  {
    slug: 'ijtimoiy',
    name_uz: 'Ijtimoiy va xayriya',
    desc_uz: 'Foizsiz va xayriya asosidagi ijtimoiy moliya vositalari',
    accent: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500' },
    instruments: [
      { slug: 'qard_hasan', name_uz: 'Qarzul hasan', short_uz: "Foizsiz, savob niyatidagi qarz; faqat asosiy summa qaytariladi." },
      { slug: 'zakot', name_uz: 'Zakot', short_uz: 'Boylikning shariat belgilagan ulushini muhtojlarga berish (farz).' },
      { slug: 'vaqf', name_uz: 'Vaqf', short_uz: "Mol-mulkni doimiy xayriya maqsadida vaqf qilish." },
      { slug: 'sadaqa', name_uz: 'Sadaqa', short_uz: 'Ixtiyoriy xayriya ehsoni.' },
    ],
  },
  {
    slug: 'kapital',
    name_uz: 'Kapital bozori va himoya',
    desc_uz: 'Investitsiya qog\'ozlari va islomiy sug\'urta',
    accent: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500' },
    instruments: [
      { slug: 'sukuk', name_uz: 'Sukuk', short_uz: "Islomiy obligatsiya — real aktivga asoslangan investitsiya guvohnomasi." },
      { slug: 'takaful', name_uz: 'Takaful', short_uz: "Islomiy sug'urta — a'zolarning o'zaro yordam jamg'armasi." },
    ],
  },
  {
    slug: 'ijara',
    name_uz: 'Ijaraga asoslangan',
    desc_uz: 'Aktivdan foydalanish huquqini ijaraga berish (lizing) modellari',
    accent: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', dot: 'bg-teal-500' },
    instruments: [
      { slug: 'ijarah', name_uz: 'Ijara', short_uz: 'Aktivdan foydalanish huquqini ijaraga berish (lizing).' },
      { slug: 'ijara_muntahiya', name_uz: 'Ijara muntahiya bittamlik', short_uz: "Ijara muddati tugagach aktiv mijoz mulkiga o'tadigan lizing." },
    ],
  },
]

/** Barcha instrumentlar tekis ro'yxat */
export const ALL_INSTRUMENTS: InstrumentDef[] = INSTRUMENT_GROUPS.flatMap(g => g.instruments)

/** slug → o'zbekcha nom (CONTRACT_LABELS — barcha joyda ishlatiladi) */
export const CONTRACT_LABELS: Record<string, string> = Object.fromEntries(
  ALL_INSTRUMENTS.map(i => [i.slug, i.name_uz]),
)

/** slug → instrument obyekti */
export const INSTRUMENT_BY_SLUG: Record<string, InstrumentDef> = Object.fromEntries(
  ALL_INSTRUMENTS.map(i => [i.slug, i]),
)

/** contract turi nomini qaytaradi (topilmasa slug o'zini) */
export function contractLabel(slug: string): string {
  return CONTRACT_LABELS[slug] ?? slug
}

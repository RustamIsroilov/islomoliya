/**
 * islomoliya.uz — AI ma'lumot yig'uvchi agent.
 *
 * Har kuni (GitHub Actions cron orqali) ishga tushadi:
 *   1. agent_sources jadvalidagi faol manbalarni (sayt / Telegram kanal) o'qiydi
 *   2. Claude API yordamida islom moliyasi bozoriga oid ma'lumotlarni ajratadi
 *   3. Hozirgi baza bilan solishtirib, faqat YANGI/O'ZGARGAN narsalarni
 *      agent_items jadvaliga "pending" statusda yozadi
 *   4. Admin /admin/agent sahifasida ko'rib tasdiqlagachgina bazaga kiradi
 *
 * Ishga tushirish:  npm run agent
 * Kerakli env:      NEXT_PUBLIC_SUPABASE_URL (yoki SUPABASE_URL),
 *                   SUPABASE_SERVICE_ROLE_KEY, ANTHROPIC_API_KEY
 * Ixtiyoriy env:    AGENT_MODEL (default: claude-haiku-4-5),
 *                   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, SITE_URL
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createHash } from 'node:crypto'
import { fetchSiteBundle, fetchTelegramPosts, type PageText } from './fetchers'
import { callClaudeTool } from './claude'
import { notifyTelegram } from '../src/lib/notify'

// ── Konstantalar ─────────────────────────────────────────────

const KINDS = ['yangi_mahsulot', 'mahsulot_yangilash', 'yangi_institut', 'malumot'] as const
const CONTRACT_TYPES = [
  'musharaka', 'kamayuvchi_musharaka', 'mudarabah',
  'murabaha', 'salam', 'istisna', 'musavama', 'tavarruq',
  'vakola', 'kafola', 'havola', 'juala',
  'qard_hasan', 'zakot', 'vaqf', 'sadaqa',
  'sukuk', 'takaful', 'ijarah', 'ijara_muntahiya',
] as const
const CATEGORIES = ['uy', 'mashina', 'biznes', 'depozit', 'boshqa'] as const
const INST_TYPES = ['bank', 'mfo', 'lizinq', 'konsalting', 'boshqa'] as const
const CURRENCIES = ['UZS', 'USD'] as const
const TARGETS = ['jismoniy', 'yuridik', 'ikkalasi'] as const

const NUM_FIELDS = [
  'min_amount', 'max_amount', 'profit_rate_min', 'profit_rate_max',
  'term_min_months', 'term_max_months',
] as const

const DEFAULT_MODEL = 'claude-haiku-4-5'

// ── Turlar ───────────────────────────────────────────────────

interface SourceRow {
  id: string
  name: string
  type: 'sayt' | 'telegram'
  url: string
}

interface InstSnap { id: string; name_uz: string; type: string }

interface ProdSnap {
  id: string
  name_uz: string
  category: string
  contract_type: string
  min_amount: number
  max_amount: number
  profit_rate_min: number
  profit_rate_max: number
  term_min_months: number
  term_max_months: number
  currency: string
  target_client: string
  institution: { name_uz: string } | null
}

/** Modeldan keladigan xom taklif (tekshirilmagan) */
interface RawTaklif {
  kind?: string
  title_uz?: string
  summary_uz?: string
  source_url?: string
  institution_name?: string
  institution_type?: string
  product?: Record<string, unknown>
  product_id?: string
  changes?: Record<string, unknown>
  institution?: { name_uz?: string; type?: string; website?: string; phone?: string }
}

interface CleanItem {
  kind: (typeof KINDS)[number]
  title_uz: string
  summary_uz: string
  source_url: string | null
  payload: Record<string, unknown>
  dedupe_hash: string
}

// ── Yordamchi funksiyalar ────────────────────────────────────

function env(name: string): string | undefined {
  const v = process.env[name]
  return v && v.trim() ? v.trim() : undefined
}

function str(v: unknown, max: number): string | undefined {
  if (typeof v !== 'string') return undefined
  const s = v.trim().slice(0, max)
  return s || undefined
}

function num(v: unknown): number | undefined {
  const n = typeof v === 'string' ? Number(v.replace(/[^\d.-]/g, '')) : Number(v)
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : undefined
}

function pickEnum<T extends readonly string[]>(v: unknown, allowed: T): T[number] | undefined {
  return typeof v === 'string' && (allowed as readonly string[]).includes(v) ? (v as T[number]) : undefined
}

/** Mahsulot maydonlarini tozalash — faqat ruxsat etilgan, to'g'ri qiymatlar qoladi */
function cleanProductFields(raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  const name = str(raw.name_uz, 160)
  if (name) out.name_uz = name
  const cat = pickEnum(raw.category, CATEGORIES)
  if (cat) out.category = cat
  const ct = pickEnum(raw.contract_type, CONTRACT_TYPES)
  if (ct) out.contract_type = ct
  for (const f of NUM_FIELDS) {
    const n = num(raw[f])
    if (n === undefined) continue
    if ((f === 'profit_rate_min' || f === 'profit_rate_max') && n > 100) continue
    out[f] = n
  }
  const cur = pickEnum(raw.currency, CURRENCIES)
  if (cur) out.currency = cur
  const tc = pickEnum(raw.target_client, TARGETS)
  if (tc) out.target_client = tc
  const desc = str(raw.description_uz, 1000)
  if (desc) out.description_uz = desc
  return out
}

function hashOf(parts: unknown[]): string {
  return createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 40)
}

function hostOf(url: string): string {
  try { return new URL(url).hostname } catch { return url }
}

/** Xom taklifni tekshirib, bazaga yozishga tayyor holatga keltirish */
function validateTaklif(raw: RawTaklif, source: SourceRow, products: ProdSnap[]): CleanItem | null {
  const kind = pickEnum(raw.kind, KINDS)
  const title = str(raw.title_uz, 200)
  const summary = str(raw.summary_uz, 1200)
  if (!kind || !title || !summary) return null
  const sourceUrl = str(raw.source_url, 500) ?? source.url
  const host = hostOf(source.url)

  if (kind === 'yangi_mahsulot') {
    const instName = str(raw.institution_name, 160)
    const product = raw.product ? cleanProductFields(raw.product) : {}
    if (!instName || !product.name_uz || !product.contract_type) return null
    const payload: Record<string, unknown> = { institution_name: instName, product }
    const instType = pickEnum(raw.institution_type, INST_TYPES)
    if (instType) payload.institution_type = instType
    return {
      kind, title_uz: title, summary_uz: summary, source_url: sourceUrl, payload,
      dedupe_hash: hashOf(['yangi_mahsulot', host, instName.toLowerCase(), product]),
    }
  }

  if (kind === 'mahsulot_yangilash') {
    const prod = products.find((p) => p.id === raw.product_id)
    if (!prod || !raw.changes) return null
    const changes = cleanProductFields(raw.changes)
    const current: Record<string, unknown> = {}
    for (const key of Object.keys(changes)) {
      const oldVal = (prod as unknown as Record<string, unknown>)[key]
      if (String(changes[key]) === String(oldVal)) {
        delete changes[key] // baza bilan bir xil — o'zgarish emas
      } else {
        current[key] = oldVal
      }
    }
    if (Object.keys(changes).length === 0) return null
    return {
      kind, title_uz: title, summary_uz: summary, source_url: sourceUrl,
      payload: {
        product_id: prod.id,
        product_name: prod.name_uz,
        institution_name: prod.institution?.name_uz ?? '',
        changes, current,
      },
      dedupe_hash: hashOf(['mahsulot_yangilash', prod.id, changes]),
    }
  }

  if (kind === 'yangi_institut') {
    const name = str(raw.institution?.name_uz, 160)
    if (!name) return null
    return {
      kind, title_uz: title, summary_uz: summary, source_url: sourceUrl,
      payload: {
        institution: {
          name_uz: name,
          type: pickEnum(raw.institution?.type, INST_TYPES) ?? 'boshqa',
          website: str(raw.institution?.website, 300),
          phone: str(raw.institution?.phone, 60),
        },
      },
      dedupe_hash: hashOf(['yangi_institut', name.toLowerCase()]),
    }
  }

  // malumot
  return {
    kind, title_uz: title, summary_uz: summary, source_url: sourceUrl, payload: {},
    dedupe_hash: hashOf(['malumot', host, title.toLowerCase().replace(/\s+/g, ' ')]),
  }
}

// ── Prompt ───────────────────────────────────────────────────

const SYSTEM_PROMPT = `Sen islomoliya.uz — O'zbekistondagi islomiy moliya mahsulotlarini jamlovchi va taqqoslovchi platformaning ma'lumot yig'uvchi AI agentisan.

VAZIFA: berilgan manba matnlaridan islom moliyasi BOZORIGA oid ma'lumotlarni ajratib, platforma bazasini yangilash uchun takliflar tayyorlash.

QOIDALAR:
1. Faqat manba matnida ANIQ yozilgan faktlarga tayan. Taxmin qilma, o'zingdan to'ldirma.
2. Hozirgi baza bilan solishtir:
   - manbadagi mahsulot bazada YO'Q → kind="yangi_mahsulot" (institution_name bilan)
   - bazadagi mahsulot shartlari manbada BOSHQACHA → kind="mahsulot_yangilash" (product_id — bazadagi ID, changes — faqat o'zgargan maydonlar)
   - mahsulot egasi bo'lgan tashkilot bazada yo'q → alohida kind="yangi_institut" taklifini HAM qo'sh
   - baza bilan bir xil bo'lsa → taklif QILMA
3. kind="malumot" — faqat chindan muhim bozor yangiligi uchun (yangi qonun/litsenziya, yangi islomiy bank yoki tashkilot ochilishi, yirik bozor statistikasi). Oddiy reklama, tadbir yoki tabrik uchun EMAS.
4. Barcha matnlarni o'zbek (lotin) alifbosida yoz. Summalar — so'mda (UZS), stavkalar — yillik foizda ("20-25% daromad" → profit_rate_min=20, profit_rate_max=25), muddatlar — oyda ("5 yilgacha" → 60).
5. contract_type to'g'ri tanlansin: murabaha — bo'lib to'lashga savdo; ijarah — ijara/lizing; mudarabah — foyda taqsimlash asosidagi depozit/investitsiya; musharaka — sheriklik; salam — oldindan to'lovli savdo; sukuk — islomiy qimmatli qog'oz; takaful — islomiy sug'urta.
6. Har taklifda source_url — ma'lumot topilgan aniq sahifa yoki post havolasi bo'lsin.
7. Yangi ma'lumot topilmasa — bo'sh ro'yxat qaytar, bu normal holat. Sifat sondan muhim.`

const PRODUCT_PROPS = {
  name_uz: { type: 'string', description: "Mahsulot nomi, masalan 'Murabaha — Avtomobil'" },
  category: { type: 'string', enum: [...CATEGORIES], description: 'Mahsulot yo\'nalishi' },
  contract_type: { type: 'string', enum: [...CONTRACT_TYPES] },
  min_amount: { type: 'number', description: "Minimal summa (so'm)" },
  max_amount: { type: 'number', description: "Maksimal summa (so'm)" },
  profit_rate_min: { type: 'number', description: 'Yillik daromad stavkasi, % dan' },
  profit_rate_max: { type: 'number', description: 'Yillik daromad stavkasi, % gacha' },
  term_min_months: { type: 'number', description: 'Minimal muddat (oy)' },
  term_max_months: { type: 'number', description: 'Maksimal muddat (oy)' },
  currency: { type: 'string', enum: [...CURRENCIES] },
  target_client: { type: 'string', enum: [...TARGETS] },
  description_uz: { type: 'string', description: '1-2 gapli tavsif (manba asosida)' },
} as const

const INPUT_SCHEMA: Record<string, unknown> = {
  type: 'object',
  properties: {
    takliflar: {
      type: 'array',
      description: "Baza uchun takliflar. Yangi ma'lumot bo'lmasa — bo'sh ro'yxat.",
      items: {
        type: 'object',
        properties: {
          kind: { type: 'string', enum: [...KINDS] },
          title_uz: { type: 'string', description: 'Qisqa sarlavha' },
          summary_uz: { type: 'string', description: "1-3 gap: nima topildi va nima taklif qilinmoqda" },
          source_url: { type: 'string', description: "Ma'lumot topilgan sahifa/post havolasi" },
          institution_name: { type: 'string', description: 'yangi_mahsulot uchun: tashkilot nomi' },
          institution_type: { type: 'string', enum: [...INST_TYPES], description: 'yangi_mahsulot uchun: tashkilot turi' },
          product: { type: 'object', description: "yangi_mahsulot uchun: mahsulot ma'lumotlari", properties: PRODUCT_PROPS },
          product_id: { type: 'string', description: "mahsulot_yangilash uchun: bazadagi mahsulot ID'si" },
          changes: { type: 'object', description: "mahsulot_yangilash uchun: FAQAT o'zgargan maydonlar", properties: PRODUCT_PROPS },
          institution: {
            type: 'object',
            description: "yangi_institut uchun: tashkilot ma'lumotlari",
            properties: {
              name_uz: { type: 'string' },
              type: { type: 'string', enum: [...INST_TYPES] },
              website: { type: 'string' },
              phone: { type: 'string' },
            },
          },
        },
        required: ['kind', 'title_uz', 'summary_uz'],
      },
    },
  },
  required: ['takliflar'],
}

function snapshotText(institutions: InstSnap[], products: ProdSnap[]): string {
  const inst = institutions.map((i) => `- ${i.name_uz} (${i.type})`).join('\n') || '- (bo\'sh)'
  const prods = products.map((p) =>
    `- [id: ${p.id}] ${p.institution?.name_uz ?? '?'} | ${p.name_uz} | ${p.contract_type} | ${p.category} | ` +
    `stavka ${p.profit_rate_min}–${p.profit_rate_max}% | muddat ${p.term_min_months}–${p.term_max_months} oy | ` +
    `summa ${p.min_amount}–${p.max_amount} ${p.currency} | mijoz: ${p.target_client}`
  ).join('\n') || '- (bo\'sh)'
  return `Institutlar:\n${inst}\n\nMahsulotlar:\n${prods}`
}

// ── Asosiy jarayon ───────────────────────────────────────────

async function collectFromSource(
  supabase: SupabaseClient,
  source: SourceRow,
  snapshot: string,
  products: ProdSnap[],
  apiKey: string,
  model: string,
): Promise<number> {
  console.log(`\n▶ Manba: ${source.name} (${source.type}) — ${source.url}`)

  const pages: PageText[] = source.type === 'telegram'
    ? await fetchTelegramPosts(source.url)
    : await fetchSiteBundle(source.url)

  if (pages.length === 0) throw new Error("Sahifadan o'qiladigan matn topilmadi")
  console.log(`  ${pages.length} ta sahifa/post o'qildi`)

  const pagesText = pages.map((p) => `--- ${p.url} ---\n${p.text}`).join('\n\n')
  const user =
    `Bugungi sana: ${new Date().toISOString().slice(0, 10)}\n\n` +
    `=== HOZIRGI BAZA ===\n${snapshot}\n\n` +
    `=== MANBA: ${source.name} (${source.url}) ===\n${pagesText}`

  const result = await callClaudeTool<{ takliflar?: RawTaklif[] }>({
    apiKey, model,
    system: SYSTEM_PROMPT,
    user,
    toolName: 'takliflar_yuborish',
    toolDescription: "Manbadan topilgan ma'lumotlar asosida baza uchun takliflarni yuborish",
    inputSchema: INPUT_SCHEMA,
  })

  const raw = Array.isArray(result.takliflar) ? result.takliflar : []
  console.log(`  Model ${raw.length} ta taklif qaytardi`)

  // Tekshirish + shu jarayon ichida takrorlanishni oldini olish
  const seen = new Set<string>()
  const clean: CleanItem[] = []
  for (const r of raw) {
    const item = validateTaklif(r, source, products)
    if (item && !seen.has(item.dedupe_hash)) {
      seen.add(item.dedupe_hash)
      clean.push(item)
    }
  }

  if (clean.length === 0) return 0

  // Avval kiritilgan (pending/approved/rejected) takliflarni o'tkazib yuborish
  const hashes = clean.map((c) => c.dedupe_hash)
  const { data: existing, error: exErr } = await supabase
    .from('agent_items').select('dedupe_hash').in('dedupe_hash', hashes)
  if (exErr) throw new Error(`agent_items o'qishda xato: ${exErr.message}`)
  const known = new Set((existing ?? []).map((e) => e.dedupe_hash as string))
  const fresh = clean.filter((c) => !known.has(c.dedupe_hash))

  if (fresh.length > 0) {
    const { error: insErr } = await supabase.from('agent_items').insert(
      fresh.map((c) => ({ ...c, source_id: source.id })),
    )
    if (insErr) throw new Error(`agent_items yozishda xato: ${insErr.message}`)
  }

  console.log(`  ✔ ${fresh.length} ta yangi taklif saqlandi (${clean.length - fresh.length} ta avvaldan mavjud)`)
  return fresh.length
}

async function main(): Promise<void> {
  const supabaseUrl = env('NEXT_PUBLIC_SUPABASE_URL') ?? env('SUPABASE_URL')
  const serviceKey = env('SUPABASE_SERVICE_ROLE_KEY')
  const apiKey = env('ANTHROPIC_API_KEY')
  const model = env('AGENT_MODEL') ?? DEFAULT_MODEL
  const siteUrl = env('SITE_URL') ?? 'https://islomoliya.uz'

  const missing = [
    !supabaseUrl && 'NEXT_PUBLIC_SUPABASE_URL',
    !serviceKey && 'SUPABASE_SERVICE_ROLE_KEY',
    !apiKey && 'ANTHROPIC_API_KEY',
  ].filter(Boolean)
  if (missing.length > 0) {
    console.error(`Xato: quyidagi env o'zgaruvchilar yo'q: ${missing.join(', ')}`)
    process.exit(1)
  }

  const supabase = createClient(supabaseUrl!, serviceKey!, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  const { data: sources, error: srcErr } = await supabase
    .from('agent_sources').select('id, name, type, url').eq('is_active', true).order('created_at')
  if (srcErr) {
    console.error(`agent_sources o'qishda xato: ${srcErr.message} — supabase/agent.sql ishga tushirilganmi?`)
    process.exit(1)
  }
  if (!sources || sources.length === 0) {
    console.log('Faol manba yo\'q — /admin/agent sahifasida manba qo\'shing.')
    return
  }

  const [{ data: instData, error: iErr }, { data: prodData, error: pErr }] = await Promise.all([
    supabase.from('institutions').select('id, name_uz, type'),
    supabase.from('products').select(
      'id, name_uz, category, contract_type, min_amount, max_amount, profit_rate_min, profit_rate_max, term_min_months, term_max_months, currency, target_client, institution:institutions(name_uz)',
    ),
  ])
  if (iErr || pErr) {
    console.error(`Baza o'qishda xato: ${iErr?.message ?? pErr?.message}`)
    process.exit(1)
  }
  const institutions = (instData ?? []) as InstSnap[]
  const products = (prodData ?? []) as unknown as ProdSnap[]
  const snapshot = snapshotText(institutions, products)

  console.log(`Model: ${model} | Manbalar: ${sources.length} ta | Bazada: ${institutions.length} institut, ${products.length} mahsulot`)

  let totalNew = 0
  let failed = 0
  for (const source of sources as SourceRow[]) {
    let status: string
    try {
      const added = await collectFromSource(supabase, source, snapshot, products, apiKey!, model)
      totalNew += added
      status = `ok: ${added} ta yangi taklif`
    } catch (e) {
      failed += 1
      status = `xato: ${e instanceof Error ? e.message : String(e)}`.slice(0, 300)
      console.error(`  ✖ ${status}`)
    }
    await supabase.from('agent_sources')
      .update({ last_checked_at: new Date().toISOString(), last_status: status })
      .eq('id', source.id)
  }

  console.log(`\nYakun: ${totalNew} ta yangi taklif, ${failed} ta manbada xato.`)

  if (totalNew > 0) {
    await notifyTelegram(
      `🤖 <b>AI Agent</b>: ${totalNew} ta yangi taklif admin tasdig'ini kutmoqda.\n` +
      `Ko'rib chiqish: ${siteUrl}/admin/agent`,
    )
  }

  // Barcha manbalar xato bergan bo'lsa — workflow'da qizil ko'rinsin
  if (failed === sources.length) process.exit(1)
}

main().catch((e) => {
  console.error('Kutilmagan xato:', e)
  process.exit(1)
})

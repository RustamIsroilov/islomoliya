/**
 * AI Agent — manbalarni o'qish moduli.
 * Tashqi kutubxonasiz: global fetch + oddiy HTML tozalash.
 *
 *  - Sayt:     asosiy sahifa + mahsulot/yangilikka o'xshash ichki sahifalar
 *  - Telegram: https://t.me/s/<kanal> ochiq preview sahifasi (API kalitsiz)
 */

const FETCH_TIMEOUT_MS = 20_000
const UA = 'Mozilla/5.0 (compatible; IslomoliyaAgent/1.0; +https://islomoliya.uz)'

/** Bitta sahifadan olingan matn */
export interface PageText {
  url: string
  text: string
}

export async function fetchHtml(url: string): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml,*/*' },
      signal: controller.signal,
      redirect: 'follow',
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.text()
  } finally {
    clearTimeout(timer)
  }
}

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
  '&#39;': "'", '&apos;': "'", '&laquo;': '«', '&raquo;': '»',
  '&mdash;': '—', '&ndash;': '–',
}

function decodeEntity(m: string): string {
  if (ENTITIES[m]) return ENTITIES[m]
  if (m.startsWith('&#')) {
    const hex = m[2]?.toLowerCase() === 'x'
    const code = hex ? parseInt(m.slice(3, -1), 16) : parseInt(m.slice(2, -1), 10)
    if (Number.isFinite(code) && code > 0 && code < 0x10ffff) {
      try { return String.fromCodePoint(code) } catch { return ' ' }
    }
  }
  return ' '
}

/** HTML'dan o'qiladigan matn ajratish */
export function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(?:br|\/p|\/div|\/li|\/tr|\/h[1-6]|\/section|\/article)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z#0-9]{2,8};/g, decodeEntity)
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

interface Link {
  url: string
  text: string
}

/** Sahifadagi shu domenga tegishli havolalarni yig'ish */
export function extractLinks(html: string, baseUrl: string): Link[] {
  const links: Link[] = []
  const seen = new Set<string>()
  const base = new URL(baseUrl)
  const re = /<a\b[^>]*href\s*=\s*["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) !== null) {
    try {
      const u = new URL(m[1], base)
      if (u.protocol !== 'https:' && u.protocol !== 'http:') continue
      if (u.hostname !== base.hostname) continue
      u.hash = ''
      const key = u.toString()
      if (seen.has(key)) continue
      seen.add(key)
      links.push({ url: key, text: stripHtml(m[2]).slice(0, 120) })
    } catch {
      // noto'g'ri URL — o'tkazib yuboramiz
    }
  }
  return links
}

/** Mahsulot/stavka/yangilikka aloqador ko'ringan havolalarni tanlash */
const LINK_KEYWORDS = [
  'mahsulot', 'product', 'moliya', 'moliyalash', 'stavka', 'foiz', 'daromad',
  'tarif', 'xizmat', 'service', 'yangilik', 'news', 'press', 'mikroqarz',
  'murabaha', 'murabaxa', 'ijara', 'ijarah', 'mudaraba', 'mudoraba',
  'musharaka', 'salam', 'sukuk', 'takaful', 'depozit', 'omonat', 'islom', 'islamic', 'halol', 'halal',
]

export function pickRelevantLinks(links: Link[], max = 6): string[] {
  const scored = links
    .map((l) => {
      // domen nomi emas, faqat sahifa yo'li + havola matni bo'yicha baholaymiz
      let path = l.url
      try { path = new URL(l.url).pathname } catch { /* bo'lmasa URL'ning o'zi */ }
      const hay = (path + ' ' + l.text).toLowerCase()
      const score = LINK_KEYWORDS.reduce((s, kw) => (hay.includes(kw) ? s + 1 : s), 0)
      return { url: l.url, score }
    })
    .filter((l) => l.score > 0)
    .sort((a, b) => b.score - a.score)
  return scored.slice(0, max).map((l) => l.url)
}

const PER_PAGE_CHARS = 8_000
const TOTAL_CHARS = 30_000

/** Sayt manbasi: asosiy sahifa + aloqador ichki sahifalar matni */
export async function fetchSiteBundle(url: string): Promise<PageText[]> {
  const mainHtml = await fetchHtml(url)
  const pages: PageText[] = [{ url, text: stripHtml(mainHtml).slice(0, PER_PAGE_CHARS) }]

  const subUrls = pickRelevantLinks(extractLinks(mainHtml, url)).filter((u) => u !== url)
  const results = await Promise.allSettled(subUrls.map((u) => fetchHtml(u)))
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') {
      const text = stripHtml(r.value).slice(0, PER_PAGE_CHARS)
      if (text.length > 200) pages.push({ url: subUrls[i], text })
    }
  })

  // umumiy hajmni cheklash
  let total = 0
  return pages.filter((p) => {
    total += p.text.length
    return total <= TOTAL_CHARS
  })
}

/** t.me havola/username'dan kanal nomini ajratish */
export function telegramUsername(input: string): string {
  const trimmed = input.trim().replace(/^@/, '')
  const m = trimmed.match(/t\.me\/(?:s\/)?([A-Za-z0-9_]+)/)
  return (m ? m[1] : trimmed).replace(/[^A-Za-z0-9_]/g, '')
}

const MAX_POSTS = 25
const PER_POST_CHARS = 1_500

/** Telegram kanalining ochiq preview sahifasidan oxirgi postlar */
export async function fetchTelegramPosts(channel: string): Promise<PageText[]> {
  const username = telegramUsername(channel)
  if (!username) throw new Error(`Kanal nomi aniqlanmadi: ${channel}`)
  const html = await fetchHtml(`https://t.me/s/${username}`)

  const chunks = html.split('tgme_widget_message_wrap').slice(1)
  if (chunks.length === 0) {
    // Kanal preview'i yopiq bo'lishi mumkin — butun sahifa matnini qaytaramiz
    const text = stripHtml(html).slice(0, PER_PAGE_CHARS)
    return text.length > 200 ? [{ url: `https://t.me/${username}`, text }] : []
  }

  const posts: PageText[] = []
  for (const chunk of chunks.slice(-MAX_POSTS)) {
    const postMatch = chunk.match(/data-post="([^"]+)"/)
    const url = postMatch ? `https://t.me/${postMatch[1]}` : `https://t.me/${username}`
    const text = stripHtml(chunk).slice(0, PER_POST_CHARS)
    if (text.length > 30) posts.push({ url, text })
  }
  return posts
}

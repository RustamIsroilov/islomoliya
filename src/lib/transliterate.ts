/**
 * O'zbek lotin matnni kirill alifbosiga o'giradi (standart 1995-yil qoidalari asosida).
 * Admin faqat lotinda yozadi — kirill versiyasi shu funksiya orqali avtomatik hosil bo'ladi.
 */

const APOSTROPHES = /[‘’ʻʼ`]/g

const DIGRAPHS: [RegExp, string][] = [
  [/sh/g, 'ш'],
  [/ch/g, 'ч'],
  // o'/g' avval ishlanishi kerak — aks holda "yo'" dagi "yo" ni "ё" deb noto'g'ri o'qib qo'yadi
  [/o'/g, 'ў'],
  [/g'/g, 'ғ'],
  [/yo/g, 'ё'],
  [/yu/g, 'ю'],
  [/ya/g, 'я'],
  [/ts/g, 'ц'],
]

const SINGLE_LETTERS: Record<string, string> = {
  a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и',
  j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'қ',
  r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з',
}

function transliterateWord(word: string): string {
  let s = word.toLowerCase()
  for (const [pattern, replacement] of DIGRAPHS) {
    s = s.replace(pattern, replacement)
  }

  let result = ''
  let atWordStart = true
  for (const ch of s) {
    if (ch === 'e') {
      result += atWordStart ? 'э' : 'е'
    } else if (ch === "'") {
      result += 'ъ'
    } else {
      result += SINGLE_LETTERS[ch] ?? ch
    }
    atWordStart = !/[a-zʼ']/i.test(ch)
  }
  return result
}

function matchCase(source: string, converted: string): string {
  if (source === source.toUpperCase() && source !== source.toLowerCase()) {
    return converted.toUpperCase()
  }
  if (source[0] === source[0]?.toUpperCase() && source[0] !== source[0]?.toLowerCase()) {
    return converted.charAt(0).toUpperCase() + converted.slice(1)
  }
  return converted
}

/** Lotin matnni kirillga o'giradi. Kirill/raqam/belgilar o'zgarishsiz qoladi. */
export function toCyrillic(text: string): string {
  if (!text) return text
  const normalized = text.replace(APOSTROPHES, "'")
  return normalized.replace(/[A-Za-z']+/g, (word) => {
    const cyr = transliterateWord(word)
    return matchCase(word, cyr)
  })
}

export type ScriptMode = 'lotin' | 'kirill'

/** Berilgan skriptga qarab matnni qaytaradi — lotin manba, kirill avtomatik. */
export function localize(text: string | null | undefined, script: ScriptMode): string {
  if (!text) return ''
  return script === 'kirill' ? toCyrillic(text) : text
}

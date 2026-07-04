import crypto from 'crypto'

const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7 // 7 kun

function sign(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex')
}

/** ADMIN_SECRET_TOKEN o'rniga cookie'ga yoziladigan, muddati bor imzolangan token. */
export function createSessionToken(secret: string): string {
  const expiresAt = Date.now() + SESSION_MAX_AGE_MS
  const payload = String(expiresAt)
  return `${payload}.${sign(payload, secret)}`
}

export function isValidSessionToken(token: string | undefined, secret: string | undefined): boolean {
  if (!token || !secret) return false
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return false
  if (Date.now() > Number(payload)) return false

  const expected = sign(payload, secret)
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

/**
 * Juda oddiy, xotirada saqlanadigan urinish hisoblagichi.
 * Server qayta ishga tushganda tozalanadi — bitta instansda ishlaydigan
 * kichik loyiha uchun yetarli, ko'p-instansli deploy uchun Redis kerak bo'ladi.
 */
const attempts = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 10

export function isRateLimited(key: string): boolean {
  const now = Date.now()
  const entry = attempts.get(key)
  if (!entry || now > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > MAX_ATTEMPTS
}

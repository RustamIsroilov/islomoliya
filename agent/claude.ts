/**
 * Anthropic Messages API — tashqi SDK'siz, oddiy fetch bilan.
 * Natija majburiy tool chaqiruvi orqali strukturali JSON ko'rinishida olinadi.
 */

const API_URL = 'https://api.anthropic.com/v1/messages'
const API_VERSION = '2023-06-01'
const MAX_TOKENS = 8_192
const MAX_ATTEMPTS = 3

export interface ClaudeToolRequest {
  apiKey: string
  model: string
  system: string
  user: string
  toolName: string
  toolDescription: string
  /** JSON Schema — tool input sxemasi */
  inputSchema: Record<string, unknown>
}

interface ContentBlock {
  type: string
  input?: unknown
  text?: string
}

interface MessagesResponse {
  content?: ContentBlock[]
  stop_reason?: string
  error?: { type?: string; message?: string }
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

/**
 * Claude'ni majburiy tool bilan chaqirib, tool input'ini qaytaradi.
 * 429/5xx xatolarda qayta urinadi.
 */
export async function callClaudeTool<T>(req: ClaudeToolRequest): Promise<T> {
  let lastError = ''
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'x-api-key': req.apiKey,
        'anthropic-version': API_VERSION,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: req.model,
        max_tokens: MAX_TOKENS,
        system: req.system,
        messages: [{ role: 'user', content: req.user }],
        tools: [{
          name: req.toolName,
          description: req.toolDescription,
          input_schema: req.inputSchema,
        }],
        tool_choice: { type: 'tool', name: req.toolName },
      }),
    })

    const json = (await res.json().catch(() => null)) as MessagesResponse | null

    if (res.ok && json?.content) {
      const toolUse = json.content.find((b) => b.type === 'tool_use')
      if (toolUse?.input) return toolUse.input as T
      lastError = 'Javobda tool_use bloki topilmadi'
    } else {
      lastError = json?.error?.message ?? `HTTP ${res.status}`
      // faqat vaqtinchalik xatolarda qayta urinamiz
      const retryable = res.status === 429 || res.status >= 500 || json?.error?.type === 'overloaded_error'
      if (!retryable) throw new Error(`Claude API xatosi: ${lastError}`)
    }

    if (attempt < MAX_ATTEMPTS) await sleep(attempt * 10_000)
  }
  throw new Error(`Claude API xatosi (${MAX_ATTEMPTS} urinishdan keyin): ${lastError}`)
}

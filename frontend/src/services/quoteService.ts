import { pickRandomQuote } from '@/data/quotes'
import type { Quote } from '@/types/quote'

/** Base URL of the backend API. Defaults to `/api` (proxied to Express in dev). */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/+$/, '')

const REQUEST_TIMEOUT_MS = 4000

/** Narrow an unknown API payload into a Quote, returning null if it doesn't match. */
function toQuote(raw: unknown): Quote | null {
  if (typeof raw !== 'object' || raw === null) return null
  const record = raw as Record<string, unknown>

  // Accept `{ quote: {...} }`, `{ data: {...} }`, or a bare quote object.
  const candidate =
    typeof record.quote === 'object' && record.quote !== null
      ? (record.quote as Record<string, unknown>)
      : typeof record.data === 'object' && record.data !== null
        ? (record.data as Record<string, unknown>)
        : record

  const text = candidate.text ?? candidate.quote
  const author = candidate.author ?? 'Unknown'

  if (typeof text !== 'string' || text.trim() === '') return null

  return {
    id: String(candidate.id ?? text),
    text: text.trim(),
    author: typeof author === 'string' ? author : String(author),
    ...(typeof candidate.category === 'string' && candidate.category.trim() !== ''
      ? { category: candidate.category.trim() }
      : {}),
  }
}

/**
 * Fetch a random quote from the backend (`GET /api/quotes/random`).
 * Pass `excludeId` to avoid the quote currently on screen.
 * Rejects on network error, timeout, HTTP error, or an unparseable payload.
 */
export async function fetchRandomQuoteFromApi(
  excludeId?: string,
  signal?: AbortSignal,
): Promise<Quote> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  const onAbort = () => controller.abort()
  signal?.addEventListener('abort', onAbort, { once: true })

  try {
    const query = excludeId ? `?exclude=${encodeURIComponent(excludeId)}` : ''
    const response = await fetch(`${API_BASE_URL}/quotes/random${query}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`Quote API responded with ${response.status}`)
    }

    const quote = toQuote(await response.json())
    if (!quote) {
      throw new Error('Quote API returned an unexpected payload')
    }
    return quote
  } finally {
    clearTimeout(timeout)
    signal?.removeEventListener('abort', onAbort)
  }
}

/** Random quote from the built-in dataset (used when the API is unavailable). */
export function fetchLocalQuote(excludeId?: string): Quote {
  return pickRandomQuote(excludeId)
}

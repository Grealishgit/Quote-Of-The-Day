import { quotes as rawQuotes } from './quotes.js'

/**
 * Normalize the raw dataset from lib/quotes.js into the API shape:
 * dedupe by text, collapse whitespace, and assign stable ids.
 */
function normalize(rawQuotes) {
  const seen = new Set()
  const normalized = []

  for (const raw of rawQuotes) {
    const text = String(raw?.text ?? '').replace(/\s+/g, ' ').trim()
    if (!text || seen.has(text)) continue
    seen.add(text)

    const author = String(raw?.author ?? '').trim() || 'Unknown'
    normalized.push({ id: String(normalized.length + 1), text, author })
  }

  return normalized
}

export const quotes = normalize(rawQuotes)

const quotesById = new Map(quotes.map((quote) => [quote.id, quote]))

/** All quotes in the collection. */
export function getAllQuotes() {
  return quotes
}

/** Total number of unique quotes available. */
export function getQuoteCount() {
  return quotes.length
}

/** Find a single quote by id, or undefined if it doesn't exist. */
export function getQuoteById(id) {
  return quotesById.get(String(id))
}

/**
 * Pick a random quote. Pass `excludeId` to avoid repeating the same quote
 * twice in a row; when only one quote remains it is returned anyway.
 */
export function getRandomQuote(excludeId) {
  if (quotes.length === 0) return undefined
  if (excludeId == null || String(excludeId) === '') {
    return quotes[Math.floor(Math.random() * quotes.length)]
  }

  const excluded = String(excludeId)
  const candidates = quotes.filter((quote) => quote.id !== excluded)
  const pool = candidates.length > 0 ? candidates : quotes
  return pool[Math.floor(Math.random() * pool.length)]
}

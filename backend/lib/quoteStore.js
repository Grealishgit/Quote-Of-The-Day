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

/** Sorted list of all distinct authors with their quote counts. */
export function getAuthors() {
  const counts = new Map()
  for (const quote of quotes) {
    counts.set(quote.author, (counts.get(quote.author) ?? 0) + 1)
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** All quotes by a given author (case-insensitive exact match). */
export function getQuotesByAuthor(author) {
  const needle = String(author).trim().toLowerCase()
  return quotes.filter((quote) => quote.author.toLowerCase() === needle)
}

/**
 * Search, sort and paginate the collection.
 *
 * @param {object} options
 * @param {string} [options.q]      Free-text match against text and author.
 * @param {string} [options.author] Filter by author (case-insensitive).
 * @param {'id'|'author'|'text'} [options.sort] Field to sort by (default `id`).
 * @param {'asc'|'desc'} [options.order] Sort direction (default `asc`).
 * @param {number} [options.page]   1-based page number (default 1).
 * @param {number} [options.limit]  Items per page (default 20).
 */
export function queryQuotes({ q, author, sort = 'id', order = 'asc', page = 1, limit = 20 } = {}) {
  let results = quotes

  if (author) {
    const needle = author.trim().toLowerCase()
    results = results.filter((quote) => quote.author.toLowerCase() === needle)
  }

  if (q) {
    const needle = q.trim().toLowerCase()
    results = results.filter(
      (quote) =>
        quote.text.toLowerCase().includes(needle) || quote.author.toLowerCase().includes(needle),
    )
  }

  const direction = order === 'desc' ? -1 : 1
  results = [...results].sort((a, b) => {
    if (sort === 'author') return direction * a.author.localeCompare(b.author)
    if (sort === 'text') return direction * a.text.localeCompare(b.text)
    return direction * (Number(a.id) - Number(b.id))
  })

  const total = results.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  const items = results.slice(start, start + limit)

  return { items, total, page, limit, totalPages }
}

/**
 * Pick a random quote. Pass `excludeId` to avoid repeating the same quote
 * twice in a row; when only one quote remains it is returned anyway.
 * Optionally restrict the pool to a given author.
 */
export function getRandomQuote(excludeId, author) {
  let pool = author ? getQuotesByAuthor(author) : quotes
  if (pool.length === 0) return undefined

  if (excludeId != null && String(excludeId) !== '') {
    const excluded = String(excludeId)
    const candidates = pool.filter((quote) => quote.id !== excluded)
    if (candidates.length > 0) pool = candidates
  }

  return pool[Math.floor(Math.random() * pool.length)]
}

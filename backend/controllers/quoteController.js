import {
  getAuthors,
  getQuoteById,
  getQuoteCount,
  getRandomQuote,
  queryQuotes,
} from '../lib/quoteStore.js'

const DEFAULT_LIMIT = 20
const MAX_LIMIT = 100
const SORT_FIELDS = new Set(['id', 'author', 'text'])

/** Parse a positive integer query param, returning `fallback` when absent or invalid. */
function parsePositiveInt(value, fallback) {
  if (typeof value !== 'string' || value.trim() === '') return fallback
  const parsed = Number(value)
  if (!Number.isInteger(parsed) || parsed < 1) return fallback
  return parsed
}

/** First value of a query param (Express can produce arrays for repeated keys). */
function firstString(value) {
  if (Array.isArray(value)) return firstString(value[0])
  return typeof value === 'string' ? value : undefined
}

/**
 * GET /api/quotes
 * Query: q, author, sort (id|author|text), order (asc|desc), page (>=1), limit (1..100).
 */
export function listQuotes(req, res) {
  const sort = firstString(req.query.sort) ?? 'id'
  if (!SORT_FIELDS.has(sort)) {
    return res.status(400).json({ error: `Invalid sort "${sort}". Expected one of: id, author, text.` })
  }

  const order = firstString(req.query.order) ?? 'asc'
  if (order !== 'asc' && order !== 'desc') {
    return res.status(400).json({ error: `Invalid order "${order}". Expected "asc" or "desc".` })
  }

  const page = parsePositiveInt(req.query.page, 1)
  const requestedLimit = parsePositiveInt(req.query.limit, DEFAULT_LIMIT)
  const limit = Math.min(requestedLimit, MAX_LIMIT)

  const { items, total, totalPages } = queryQuotes({
    q: firstString(req.query.q),
    author: firstString(req.query.author),
    sort,
    order,
    page,
    limit,
  })

  res.json({
    count: items.length,
    total,
    page,
    limit,
    totalPages,
    quotes: items,
  })
}

/** GET /api/quotes/random?exclude=<id>&author=<name> - a random quote. */
export function getRandom(req, res) {
  const exclude = firstString(req.query.exclude)
  const author = firstString(req.query.author)
  const quote = getRandomQuote(exclude, author)

  if (!quote) {
    return res.status(503).json({ error: 'No quotes available' })
  }

  res.json({ quote, total: getQuoteCount() })
}

/** GET /api/quotes/authors - distinct authors with quote counts. */
export function listAuthors(req, res) {
  const authors = getAuthors()
  res.json({ count: authors.length, authors })
}

/** GET /api/quotes/:id - a single quote by id. */
export function getQuote(req, res) {
  const quote = getQuoteById(req.params.id)

  if (!quote) {
    return res.status(404).json({ error: `Quote not found for id "${req.params.id}"` })
  }

  res.json({ quote })
}

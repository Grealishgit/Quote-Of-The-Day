import {
  getAllQuotes,
  getQuoteById,
  getQuoteCount,
  getRandomQuote,
} from '../lib/quoteStore.js'

/** GET /api/quotes — list every quote in the collection. */
export function listQuotes(req, res) {
  const quotes = getAllQuotes()
  res.json({ count: quotes.length, quotes })
}

/** GET /api/quotes/random?exclude=<id> — a random quote, optionally avoiding one id. */
export function getRandom(req, res) {
  const { exclude } = req.query
  const quote = getRandomQuote(typeof exclude === 'string' ? exclude : undefined)

  if (!quote) {
    return res.status(503).json({ error: 'No quotes available' })
  }

  res.json({ quote, total: getQuoteCount() })
}

/** GET /api/quotes/:id — a single quote by id. */
export function getQuote(req, res) {
  const quote = getQuoteById(req.params.id)

  if (!quote) {
    return res.status(404).json({ error: `Quote not found for id "${req.params.id}"` })
  }

  res.json({ quote })
}

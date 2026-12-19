import cors from 'cors'
import express from 'express'
import { getQuoteCount } from './lib/quoteStore.js'
import quoteRoutes from './routes/quoteRoutes.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      quotes: getQuoteCount(),
      uptime: process.uptime(),
    })
  })

  // REST API index: describes the available resources.
  app.get('/api', (req, res) => {
    res.json({
      name: 'Quote of the Day API',
      version: '1.0.0',
      endpoints: [
        { method: 'GET', path: '/api/health', description: 'Service health check' },
        {
          method: 'GET',
          path: '/api/quotes',
          description: 'List quotes (supports q, author, sort, order, page, limit)',
        },
        {
          method: 'GET',
          path: '/api/quotes/random',
          description: 'Get a random quote (supports exclude, author)',
        },
        { method: 'GET', path: '/api/quotes/authors', description: 'List distinct authors' },
        { method: 'GET', path: '/api/quotes/:id', description: 'Get a single quote by id' },
      ],
    })
  })

  app.use('/api/quotes', quoteRoutes)

  app.use((req, res) => {
    res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` })
  })

  app.use((err, req, res, next) => {
    console.error(err)
    res.status(err.status || 500).json({ error: 'Internal server error' })
  })

  return app
}

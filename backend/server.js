import cors from 'cors'
import express from 'express'
import { getQuoteCount } from './lib/quoteStore.js'
import quoteRoutes from './routes/quoteRoutes.js'

const app = express()
const PORT = Number(process.env.PORT) || 3000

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

app.use('/api/quotes', quoteRoutes)

app.use((req, res) => {
  res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`Quote of the Day API listening on http://localhost:${PORT}`)
  console.log(`  ${getQuoteCount()} quotes loaded`)
})

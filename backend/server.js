import { createApp } from './app.js'
import { getQuoteCount } from './lib/quoteStore.js'

const PORT = Number(process.env.PORT) || 7001
const app = createApp()

app.listen(PORT, () => {
  console.log(`Quote of the Day API listening on localhost:${PORT}`)
  console.log(`  ${getQuoteCount()} quotes loaded`)
})

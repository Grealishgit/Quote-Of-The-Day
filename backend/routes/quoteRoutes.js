import { Router } from 'express'
import { getQuote, getRandom, listAuthors, listQuotes } from '../controllers/quoteController.js'

const router = Router()

router.get('/', listQuotes)
router.get('/random', getRandom)
router.get('/authors', listAuthors)
router.get('/:id', getQuote)

export default router

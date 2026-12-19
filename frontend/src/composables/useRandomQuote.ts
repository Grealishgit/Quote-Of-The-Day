import { ref } from 'vue'
import { fetchLocalQuote, fetchRandomQuoteFromApi } from '@/services/quoteService'
import type { Quote, QuoteSource } from '@/types/quote'

export function useRandomQuote() {
  const quote = ref<Quote | null>(null)
  const source = ref<QuoteSource>('local')
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Monotonic id so stale responses from earlier clicks are ignored.
  let requestId = 0

  function showLocalQuote() {
    quote.value = fetchLocalQuote(quote.value?.id)
    source.value = 'local'
    error.value = null
  }

  /** Fetch a fresh quote from the API, falling back to the local pool on failure. */
  async function fetchRandomQuote() {
    const id = ++requestId
    isLoading.value = true
    error.value = null

    try {
      const fetched = await fetchRandomQuoteFromApi(quote.value?.id)
      if (id !== requestId) return
      quote.value = fetched
      source.value = 'api'
    } catch {
      if (id !== requestId) return
      showLocalQuote()
      error.value = 'Could not reach the quote server — showing a local quote instead.'
    } finally {
      if (id === requestId) isLoading.value = false
    }
  }

  return { quote, source, isLoading, error, fetchRandomQuote, showLocalQuote }
}

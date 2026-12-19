export interface Quote {
  id: string
  text: string
  author: string
  /** Optional: the backend dataset doesn't categorize quotes. */
  category?: string
}

export type QuoteSource = 'api' | 'local'

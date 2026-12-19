import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import { createApp } from '../app.js'

let server
let baseUrl

before(async () => {
  server = createApp().listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(() => new Promise((resolve) => server.close(resolve)))

async function getJson(path) {
  const response = await fetch(`${baseUrl}${path}`)
  return { status: response.status, body: await response.json() }
}

describe('Quote API', () => {
  it('GET /api/health reports status and quote count', async () => {
    const { status, body } = await getJson('/api/health')
    assert.equal(status, 200)
    assert.equal(body.status, 'ok')
    assert.ok(body.quotes > 1)
  })

  it('GET /api describes the endpoints', async () => {
    const { status, body } = await getJson('/api')
    assert.equal(status, 200)
    assert.ok(body.endpoints.some((e) => e.path === '/api/quotes/random'))
  })

  it('GET /api/quotes returns a paginated page', async () => {
    const { status, body } = await getJson('/api/quotes')
    assert.equal(status, 200)
    assert.equal(body.page, 1)
    assert.equal(body.limit, 20)
    assert.equal(body.quotes.length, 20)
    assert.ok(body.total >= body.quotes.length)
    assert.ok(body.totalPages >= 1)
  })

  it('GET /api/quotes respects page and limit', async () => {
    const first = await getJson('/api/quotes?limit=5&page=1')
    const second = await getJson('/api/quotes?limit=5&page=2')
    assert.equal(first.body.quotes.length, 5)
    assert.equal(second.body.quotes.length, 5)
    assert.notEqual(first.body.quotes[0].id, second.body.quotes[0].id)
  })

  it('GET /api/quotes filters by q and author', async () => {
    const byAuthor = await getJson('/api/quotes?author=Albert%20Einstein')
    assert.equal(byAuthor.status, 200)
    assert.ok(byAuthor.body.total > 0)
    assert.ok(byAuthor.body.quotes.every((q) => q.author === 'Albert Einstein'))

    const byText = await getJson('/api/quotes?q=code&limit=100')
    assert.ok(byText.body.quotes.every((q) =>
      `${q.text} ${q.author}`.toLowerCase().includes('code'),
    ))
  })

  it('GET /api/quotes sorts by author descending', async () => {
    const { body } = await getJson('/api/quotes?sort=author&order=desc&limit=100')
    const authors = body.quotes.map((q) => q.author)
    const sorted = [...authors].sort((a, b) => b.localeCompare(a))
    assert.deepEqual(authors, sorted)
  })

  it('GET /api/quotes rejects invalid sort/order', async () => {
    assert.equal((await getJson('/api/quotes?sort=bogus')).status, 400)
    assert.equal((await getJson('/api/quotes?order=sideways')).status, 400)
  })

  it('GET /api/quotes/random returns a quote', async () => {
    const { status, body } = await getJson('/api/quotes/random')
    assert.equal(status, 200)
    assert.ok(body.quote.id)
    assert.ok(body.quote.text)
    assert.ok(body.quote.author)
  })

  it('GET /api/quotes/random?exclude never repeats the excluded id', async () => {
    const first = await getJson('/api/quotes/random')
    for (let i = 0; i < 25; i++) {
      const next = await getJson(`/api/quotes/random?exclude=${first.body.quote.id}`)
      assert.notEqual(next.body.quote.id, first.body.quote.id)
    }
  })

  it('GET /api/quotes/random?author only returns that author', async () => {
    const { body } = await getJson('/api/quotes/random?author=Albert%20Einstein')
    assert.equal(body.quote.author, 'Albert Einstein')
  })

  it('GET /api/quotes/authors lists distinct authors', async () => {
    const { status, body } = await getJson('/api/quotes/authors')
    assert.equal(status, 200)
    assert.ok(body.count > 1)
    assert.ok(body.authors.every((a) => a.name && a.count > 0))
  })

  it('GET /api/quotes/:id returns the matching quote', async () => {
    const { status, body } = await getJson('/api/quotes/1')
    assert.equal(status, 200)
    assert.equal(body.quote.id, '1')
  })

  it('GET /api/quotes/:id returns 404 for unknown ids', async () => {
    const { status, body } = await getJson('/api/quotes/999999')
    assert.equal(status, 404)
    assert.ok(body.error)
  })

  it('unknown routes return a JSON 404', async () => {
    const { status, body } = await getJson('/api/nope')
    assert.equal(status, 404)
    assert.match(body.error, /Not found/)
  })
})

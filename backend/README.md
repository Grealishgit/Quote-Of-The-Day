# Quote of the Day — Backend

Node.js + Express 5 REST API that serves the quotes stored in `lib/quotes.js`
(577 raw entries, deduplicated to 556 unique quotes at load time).

## Running

```sh
npm install
npm start        # http://localhost:3000
npm run server   # same, with node --watch
npm test         # API smoke tests (node:test)
```

`PORT` defaults to `3000`. CORS is open (`*`) so the Vite dev server and any
other client can call the API directly.

## Endpoints

| Method | Path                      | Description                                              |
| ------ | ------------------------- | -------------------------------------------------------- |
| GET    | `/api`                    | API index — lists every endpoint                         |
| GET    | `/api/health`             | Health check (`status`, `quotes`, `uptime`)              |
| GET    | `/api/quotes`             | List quotes (paginated, searchable, sortable)            |
| GET    | `/api/quotes/random`      | One random quote                                         |
| GET    | `/api/quotes/authors`     | Distinct authors with quote counts                       |
| GET    | `/api/quotes/:id`         | A single quote by id                                     |

### `GET /api/quotes`

| Query    | Values                 | Default | Notes                          |
| -------- | ---------------------- | ------- | ------------------------------ |
| `q`      | text                   | —       | Matches text and author        |
| `author` | text                   | —       | Case-insensitive exact match   |
| `sort`   | `id`, `author`, `text` | `id`    | Invalid values → `400`         |
| `order`  | `asc`, `desc`          | `asc`   | Invalid values → `400`         |
| `page`   | integer ≥ 1            | `1`     |                                |
| `limit`  | integer 1–100          | `20`    | Values above 100 are clamped   |

Response:

```json
{
  "count": 20,
  "total": 556,
  "page": 1,
  "limit": 20,
  "totalPages": 28,
  "quotes": [{ "id": "1", "text": "...", "author": "..." }]
}
```

### `GET /api/quotes/random`

| Query     | Notes                                                       |
| --------- | ----------------------------------------------------------- |
| `exclude` | Quote id to avoid, so the same quote isn't returned twice   |
| `author`  | Restrict the pool to one author (case-insensitive)          |

Response: `{ "quote": { "id", "text", "author" }, "total": 556 }`.
Returns `503` if the pool is empty (e.g. `author` matches nobody).

### `GET /api/quotes/:id`

Response: `{ "quote": { "id", "text", "author" } }`, or `404` with
`{ "error": "Quote not found for id \"...\"" }`.

## Layout

```
server.js                  # entry point — listens on PORT
app.js                     # Express app (exported createApp() for tests)
routes/quoteRoutes.js      # /api/quotes router
controllers/quoteController.js
lib/quotes.js              # raw dataset (source of truth)
lib/quoteStore.js          # normalize/dedupe, query, random, authors
tests/api.test.js          # node:test suite
```

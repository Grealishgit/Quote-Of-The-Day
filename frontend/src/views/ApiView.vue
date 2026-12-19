<script setup lang="ts">
import { reactive, ref } from 'vue'
import { API_BASE_URL } from '@/services/quoteService'

interface Param {
  name: string
  placeholder: string
  hint?: string
}

interface Endpoint {
  id: string
  path: string
  title: string
  description: string
  params: Param[]
}

const endpoints: Endpoint[] = [
  {
    id: 'quotes',
    path: '/quotes',
    title: 'List quotes',
    description: 'Paginated collection with search, author filter and sorting.',
    params: [
      { name: 'q', placeholder: 'code', hint: 'Search text/author' },
      { name: 'author', placeholder: 'Albert Einstein', hint: 'Exact author' },
      { name: 'sort', placeholder: 'id', hint: 'id | author | text' },
      { name: 'order', placeholder: 'asc', hint: 'asc | desc' },
      { name: 'page', placeholder: '1' },
      { name: 'limit', placeholder: '5', hint: '1–100' },
    ],
  },
  {
    id: 'random',
    path: '/quotes/random',
    title: 'Random quote',
    description: 'A single random quote. Pass the current id as exclude to avoid repeats.',
    params: [
      { name: 'exclude', placeholder: '12', hint: 'Avoid this id' },
      { name: 'author', placeholder: 'Albert Einstein' },
    ],
  },
  {
    id: 'authors',
    path: '/quotes/authors',
    title: 'Authors',
    description: 'All distinct authors with their quote counts.',
    params: [],
  },
  {
    id: 'by-id',
    path: '/quotes/42',
    title: 'Quote by id',
    description: 'Fetch a single quote. Try an unknown id (e.g. 999999) to see a 404.',
    params: [],
  },
  {
    id: 'health',
    path: '/health',
    title: 'Health',
    description: 'Service status, quote count and uptime.',
    params: [],
  },
]

const inputs = reactive<Record<string, Record<string, string>>>(
  Object.fromEntries(
    endpoints.map((endpoint) => [
      endpoint.id,
      Object.fromEntries(endpoint.params.map((param) => [param.name, ''])),
    ]),
  ),
)
const results = reactive<
  Record<string, { status: number | null; body: string; loading: boolean } | undefined>
>({})

function buildUrl(endpoint: Endpoint): string {
  const values = inputs[endpoint.id] ?? {}
  const query = new URLSearchParams()
  for (const param of endpoint.params) {
    const value = values[param.name]?.trim()
    if (value) query.set(param.name, value)
  }
  const qs = query.toString()
  return `${API_BASE_URL}${endpoint.path}${qs ? `?${qs}` : ''}`
}

async function send(endpoint: Endpoint) {
  results[endpoint.id] = { status: null, body: '', loading: true }
  try {
    const response = await fetch(buildUrl(endpoint), { headers: { Accept: 'application/json' } })
    const text = await response.text()
    let pretty = text
    try {
      pretty = JSON.stringify(JSON.parse(text), null, 2)
    } catch {
      // Non-JSON response — show raw text.
    }
    results[endpoint.id] = { status: response.status, body: pretty, loading: false }
  } catch (error) {
    results[endpoint.id] = {
      status: null,
      body: error instanceof Error ? error.message : 'Request failed',
      loading: false,
    }
  }
}
</script>

<template>
  <section class="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
    <p class="text-sm font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
      Developer
    </p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">REST API</h1>
    <p class="mt-3 max-w-2xl text-base text-stone-600 dark:text-stone-400">
      Every quote is available over a simple read-only JSON API. All endpoints live under the base
      URL below and return
      <code class="rounded bg-stone-200/70 px-1.5 py-0.5 text-sm dark:bg-stone-800"
        >application/json</code
      >.
    </p>
    <div
      class="mt-6 inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white/80 px-4 py-2 font-mono text-sm shadow-sm dark:border-stone-800 dark:bg-stone-900/70"
    >
      <span
        class="rounded bg-emerald-500/15 px-1.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400"
        >BASE</span
      >
      {{ API_BASE_URL }}
    </div>

    <div class="mt-10 space-y-5">
      <article
        v-for="endpoint in endpoints"
        :key="endpoint.id"
        class="rounded-2xl border border-stone-200/80 bg-white/80 p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900/70"
      >
        <div class="flex flex-wrap items-center gap-3">
          <span
            class="rounded-md bg-emerald-500/15 px-2 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400"
          >
            GET
          </span>
          <code class="font-mono text-sm font-medium text-stone-800 dark:text-stone-100">
            /api{{ endpoint.path }}
          </code>
          <span class="text-sm text-stone-500 dark:text-stone-400">— {{ endpoint.title }}</span>
        </div>
        <p class="mt-2 text-sm text-stone-600 dark:text-stone-400">{{ endpoint.description }}</p>

        <form
          v-if="endpoint.params.length"
          class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          @submit.prevent="send(endpoint)"
        >
          <label
            v-for="param in endpoint.params"
            :key="param.name"
            class="flex flex-col gap-1 text-xs text-stone-500 dark:text-stone-400"
          >
            <span class="font-mono font-semibold text-stone-700 dark:text-stone-300">
              {{ param.name }}
              <span v-if="param.hint" class="font-sans font-normal">({{ param.hint }})</span>
            </span>
            <input
              v-model="inputs[endpoint.id]![param.name]!"
              type="text"
              :placeholder="param.placeholder"
              class="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
            />
          </label>
        </form>

        <div class="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            class="cursor-pointer rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:cursor-wait disabled:opacity-60 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
            :disabled="results[endpoint.id]?.loading"
            @click="send(endpoint)"
          >
            {{ results[endpoint.id]?.loading ? 'Sending…' : 'Send request' }}
          </button>
          <span class="truncate font-mono text-xs text-stone-400 dark:text-stone-500">
            {{ buildUrl(endpoint) }}
          </span>
        </div>

        <div v-if="results[endpoint.id]" class="mt-4">
          <div class="mb-2 flex items-center gap-2 text-xs font-semibold">
            <span class="text-stone-500 dark:text-stone-400">Response</span>
            <span
              v-if="results[endpoint.id]!.status !== null"
              class="rounded-md px-1.5 py-0.5 font-mono"
              :class="
                results[endpoint.id]!.status! < 400
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
              "
            >
              {{ results[endpoint.id]!.status }}
            </span>
          </div>
          <pre
            class="max-h-72 overflow-auto rounded-xl bg-stone-950 p-4 font-mono text-xs leading-relaxed text-stone-100"
            >{{ results[endpoint.id]!.body }}</pre>
        </div>
      </article>
    </div>
  </section>
</template>

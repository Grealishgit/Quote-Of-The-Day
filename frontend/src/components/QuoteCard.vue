<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import type { Quote, QuoteSource } from '@/types/quote'
import { copyText } from '@/utils/clipboard'
import IconCopy from '@/components/icons/IconCopy.vue'
import IconCheck from '@/components/icons/IconCheck.vue'

const props = defineProps<{
  quote: Quote | null
  source: QuoteSource
}>()

const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

// Reset the copy confirmation whenever a new quote is shown.
watch(
  () => props.quote,
  () => {
    copied.value = false
    clearTimeout(copiedTimer)
  },
)

onBeforeUnmount(() => clearTimeout(copiedTimer))

async function handleCopy() {
  if (!props.quote) return
  const ok = await copyText(`"${props.quote.text}" — ${props.quote.author}`)
  if (!ok) return
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <article
    class="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-white/80 p-8 shadow-xl shadow-stone-900/5 backdrop-blur transition-colors dark:border-stone-800 dark:bg-stone-900/70 sm:p-12"
  >
    <!-- Decorative glow -->
    <div
      class="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-amber-400/20 blur-3xl dark:bg-amber-500/10"
      aria-hidden="true"
    />

    <Transition
      name="quote"
      mode="out-in"
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="quote" :key="quote.text" class="relative">
        <div class="flex items-start justify-between gap-4">
          <span
            v-if="quote.category"
            class="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-amber-700 uppercase dark:bg-amber-400/10 dark:text-amber-400"
          >
            {{ quote.category }}
          </span>
          <span v-else aria-hidden="true" />

          <button
            type="button"
            class="flex items-center cursor-pointer gap-1.5 rounded-full border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            :aria-label="copied ? 'Quote copied' : 'Copy quote to clipboard'"
            @click="handleCopy"
          >
            <icon-check v-if="copied" class="size-3.5 text-emerald-500" />
            <icon-copy v-else class="size-3.5" />
            {{ copied ? 'Copied' : 'Copy' }}
          </button>
        </div>

        <span
          class="pointer-events-none absolute -top-6 -left-2 -z-0 font-serif text-[7rem] leading-none text-amber-500/10 select-none dark:text-amber-400/10"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        <figure class="relative mt-6">
          <blockquote
            class="font-serif text-2xl leading-snug text-stone-800 sm:text-3xl md:text-[2.5rem] md:leading-tight dark:text-stone-100"
          >
            {{ quote.text }}
          </blockquote>
          <figcaption class="mt-6 text-base font-medium text-stone-500 dark:text-stone-400">
            &mdash; {{ quote.author }}
          </figcaption>
        </figure>
      </div>

      <div v-else class="relative space-y-4 py-2" aria-hidden="true">
        <div class="h-4 w-24 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div class="h-8 w-full animate-pulse rounded-lg bg-stone-200 dark:bg-stone-800" />
        <div class="h-8 w-3/4 animate-pulse rounded-lg bg-stone-200 dark:bg-stone-800" />
        <div class="h-4 w-40 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
      </div>
    </Transition>

    <p
      v-if="quote"
      class="relative mt-8 border-t border-stone-200/70 pt-4 text-xs text-stone-400 dark:border-stone-800 dark:text-stone-500"
    >
      {{
        source === 'api'
          ? 'Served fresh from the quote server.'
          : 'Picked from the built-in collection.'
      }}
    </p>
  </article>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useRandomQuote } from '@/composables/useRandomQuote'
import QuoteCard from '@/components/QuoteCard.vue'
import IconRefresh from '@/components/icons/IconRefresh.vue'

const { quote, source, isLoading, error, fetchRandomQuote } = useRandomQuote()

function onKeydown(event: KeyboardEvent) {
  if (event.key.toLowerCase() !== 'r' || event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target as HTMLElement | null
  if (
    target &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  ) {
    return
  }
  event.preventDefault()
  if (!isLoading.value) void fetchRandomQuote()
}

onMounted(() => {
  // A fresh quote on every load/refresh.
  void fetchRandomQuote()
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section class="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
    <div class="mb-8 text-center">
      <p class="text-sm font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
        Daily Inspiration
      </p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Quote of the Day</h1>
      <p class="mx-auto mt-3 max-w-xl text-base text-stone-600 dark:text-stone-400">
        Refresh the page or hit the button for a fresh dose of wisdom.
      </p>
    </div>

    <QuoteCard :quote="quote" :source="source" />

    <div class="mt-8 flex flex-col items-center gap-4">
      <button
        type="button"
        class="group inline-flex items-center gap-2.5 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-900/20 transition hover:bg-amber-600 hover:shadow-amber-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:cursor-wait disabled:opacity-70 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
        :disabled="isLoading"
        @click="fetchRandomQuote"
      >
        <icon-refresh
          class="size-4.5 transition-transform duration-500"
          :class="{ 'animate-spin': isLoading }"
        />
        {{ isLoading ? 'Fetching…' : 'New Quote' }}
      </button>

      <p class="text-xs text-stone-500 dark:text-stone-500">
        or press
        <kbd
          class="rounded-md border border-stone-300 bg-white px-1.5 py-0.5 font-sans text-[0.7rem] font-semibold text-stone-700 shadow-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
        >
          R
        </kbd>
        for another
      </p>

      <p
        v-if="error"
        role="status"
        class="max-w-md rounded-lg border border-amber-300/70 bg-amber-50 px-4 py-2 text-center text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
      >
        {{ error }}
      </p>
    </div>
  </section>
</template>

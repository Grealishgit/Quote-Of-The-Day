<script setup lang="ts">
const channels = [
  {
    name: 'ntfy',
    description:
      'Push notifications delivered to your phone or desktop through an ntfy topic — no account or app setup required on the receiving side.',
    tag: 'Push',
  },
  {
    name: 'WhatsApp',
    description:
      'Daily quotes sent straight to WhatsApp chats. We integrate without the WhatsApp Business API, keeping the setup lightweight and personal.',
    tag: 'Messaging',
  },
]
</script>

<template>
  <section class="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
    <p class="text-sm font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
      About
    </p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">How it works</h1>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
      Quote of the Day serves a random quote whenever you refresh the page or ask for a new one.
      Behind the scenes, the backend picks a quote and pushes it out to your favourite channels so
      inspiration finds you even when you are not browsing.
    </p>

    <div class="mt-10 grid gap-4 sm:grid-cols-2">
      <article
        v-for="channel in channels"
        :key="channel.name"
        class="rounded-2xl border border-stone-200/80 bg-white/80 p-6 shadow-sm transition hover:shadow-md dark:border-stone-800 dark:bg-stone-900/70"
      >
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold">{{ channel.name }}</h2>
          <span
            class="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-400"
          >
            {{ channel.tag }}
          </span>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {{ channel.description }}
        </p>
      </article>
    </div>

    <article
      class="mt-4 rounded-2xl border border-stone-200/80 bg-white/80 p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900/70"
    >
      <h2 class="text-lg font-semibold">The stack</h2>
      <ul class="mt-3 space-y-2 text-sm text-stone-600 dark:text-stone-400">
        <li class="flex gap-2">
          <span class="text-amber-500" aria-hidden="true">&#8226;</span>
          <span
            ><strong class="font-medium text-stone-800 dark:text-stone-200">Frontend</strong> — Vue
            3, TypeScript, Vite and Tailwind CSS.</span
          >
        </li>
        <li class="flex gap-2">
          <span class="text-amber-500" aria-hidden="true">&#8226;</span>
          <span
            ><strong class="font-medium text-stone-800 dark:text-stone-200">Backend</strong> —
            Node.js and Express, serving random quotes and dispatching them via ntfy and
            WhatsApp.</span
          >
        </li>
      </ul>
    </article>
  </section>
</template>

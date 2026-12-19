<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import IconSun from '@/components/icons/IconSun.vue'
import IconMoon from '@/components/icons/IconMoon.vue'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur dark:border-stone-800/70 dark:bg-stone-950/80"
  >
    <div class="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6">
      <RouterLink to="/" class="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <!-- <span
          class="flex size-8 items-center justify-center rounded-lg bg-amber-500 text-stone-950 shadow-sm"
        >
          <icon-quote class="size-4" />
        </span> -->
        <span>Quote of the Day</span>
      </RouterLink>

      <nav class="flex items-center gap-1">
        <RouterLink
          to="/"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          active-class="bg-stone-200/70 text-stone-900 dark:bg-stone-800 dark:text-stone-100"
          exact-active-class="bg-stone-200/70 text-stone-900 dark:bg-stone-800 dark:text-stone-100"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/about"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          active-class="bg-stone-200/70 text-stone-900 dark:bg-stone-800 dark:text-stone-100"
        >
          About
        </RouterLink>

         <RouterLink
          to="/api"
          class="rounded-md px-3 py-1.5 text-sm font-medium text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          active-class="bg-stone-200/70 text-stone-900 dark:bg-stone-800 dark:text-stone-100"
        >
          API
        </RouterLink>

        <button
          type="button"
          class="ml-2 flex cursor-pointer size-9 items-center justify-center rounded-full border border-stone-300 text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          <icon-sun v-if="isDark" class="size-4.5" />
          <icon-moon v-else class="size-4.5" />
        </button>
      </nav>
    </div>
  </header>
</template>

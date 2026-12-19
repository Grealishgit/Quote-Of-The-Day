import { ref, watch } from 'vue'

type ThemePreference = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'qotd:theme'

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    // localStorage can be unavailable (e.g. private mode); fall through to system.
  }
  return 'system'
}

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
}

// Shared across all callers so the header toggle and any other consumer stay in sync.
const preference = ref<ThemePreference>(readPreference())
const isDark = ref(false)

function applyTheme() {
  const dark = preference.value === 'dark' || (preference.value === 'system' && systemPrefersDark())
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
}

if (typeof window !== 'undefined') {
  applyTheme()
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (preference.value === 'system') applyTheme()
  })
}

export function useTheme() {
  watch(preference, (value) => {
    try {
      if (value === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Ignore storage failures - the theme still applies for this session.
    }
    applyTheme()
  })

  function toggleTheme() {
    preference.value = isDark.value ? 'light' : 'dark'
  }

  return { isDark, preference, toggleTheme }
}

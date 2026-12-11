import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const THEME_KEY = 'vue-template-theme'
const TOKEN_KEY = 'vue-template-token'

function readStorage(key, fallback = '') {
  if (typeof window === 'undefined') return fallback
  return window.localStorage.getItem(key) || fallback
}

export const useAppStore = defineStore('app', () => {
  const theme = ref(readStorage(THEME_KEY, 'light'))
  const token = ref(readStorage(TOKEN_KEY))
  const isDark = computed(() => theme.value === 'dark')

  watch(
    theme,
    (value) => {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = value
      }
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(THEME_KEY, value)
      }
    },
    { immediate: true }
  )

  function toggleTheme() {
    theme.value = isDark.value ? 'light' : 'dark'
  }

  function setToken(value) {
    token.value = value
    if (typeof window === 'undefined') return

    if (value) {
      window.localStorage.setItem(TOKEN_KEY, value)
    } else {
      window.localStorage.removeItem(TOKEN_KEY)
    }
  }

  function clearToken() {
    setToken('')
  }

  return {
    theme,
    token,
    isDark,
    toggleTheme,
    setToken,
    clearToken
  }
})

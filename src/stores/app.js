import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { applyUiTheme, DEFAULT_UI_THEME, normalizeHexColor } from '@/utils/theme'

const THEME_KEY = 'vue-template-theme'
const UI_THEME_KEY = 'vue-template-ui-theme'
const TOKEN_KEY = 'vue-template-token'

function readStorage(key, fallback = '') {
  if (typeof window === 'undefined') return fallback
  return window.localStorage.getItem(key) || fallback
}

function readSessionStorage(key, fallback = '') {
  if (typeof window === 'undefined') return fallback
  return window.sessionStorage.getItem(key) || fallback
}

function readToken() {
  return readStorage(TOKEN_KEY) || readSessionStorage(TOKEN_KEY)
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, value)
}

function readJsonStorage(key, fallback) {
  const raw = readStorage(key, '')
  if (!raw) return { ...fallback }

  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ...fallback }
    return { ...fallback, ...parsed }
  } catch {
    return { ...fallback }
  }
}

export const useAppStore = defineStore('app', () => {
  const theme = ref(readStorage(THEME_KEY, 'light'))
  const token = ref(readToken())
  const uiTheme = ref(readJsonStorage(UI_THEME_KEY, DEFAULT_UI_THEME))
  const isDark = computed(() => theme.value === 'dark')

  watch(
    theme,
    (value) => {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = value
        document.documentElement.classList.toggle('dark', value === 'dark')
      }
      writeStorage(THEME_KEY, value)
    },
    { immediate: true }
  )

  watch(
    uiTheme,
    (value) => {
      applyUiTheme(value)
      writeStorage(UI_THEME_KEY, JSON.stringify(value))
    },
    { deep: true, immediate: true }
  )

  function setTheme(value) {
    theme.value = value === 'dark' ? 'dark' : 'light'
  }

  function toggleTheme() {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  function setUiTheme(patch) {
    uiTheme.value = {
      ...uiTheme.value,
      ...patch,
      primaryColor: patch.primaryColor
        ? normalizeHexColor(patch.primaryColor)
        : uiTheme.value.primaryColor
    }
  }

  function resetUiTheme() {
    uiTheme.value = { ...DEFAULT_UI_THEME }
  }

  function setToken(value, remember = true) {
    token.value = value
    if (typeof window === 'undefined') return

    if (value && remember) {
      window.localStorage.setItem(TOKEN_KEY, value)
    } else {
      window.localStorage.removeItem(TOKEN_KEY)
    }

    if (value && !remember) {
      window.sessionStorage.setItem(TOKEN_KEY, value)
    } else {
      window.sessionStorage.removeItem(TOKEN_KEY)
    }
  }

  function clearToken() {
    setToken('')
  }

  return {
    theme,
    token,
    uiTheme,
    isDark,
    setTheme,
    toggleTheme,
    setUiTheme,
    resetUiTheme,
    setToken,
    clearToken
  }
})

<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { House, Info, Moon, Sun, Zap } from '@lucide/vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const themeLabel = computed(() => (appStore.isDark ? '切换浅色' : '切换深色'))
const themeIcon = computed(() => (appStore.isDark ? Sun : Moon))
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink class="brand" to="/">
        <span class="brand-mark"><Zap :size="18" :stroke-width="2.4" /></span>
        <span class="brand-name">VueTemplate</span>
      </RouterLink>

      <nav class="site-nav" aria-label="主导航">
        <RouterLink class="nav-link" to="/"><House :size="16" />首页</RouterLink>
        <RouterLink class="nav-link" to="/about"><Info :size="16" />关于</RouterLink>
      </nav>

      <button class="theme-toggle" type="button" @click="appStore.toggleTheme">
        <component :is="themeIcon" :size="15" />
        <span>{{ themeLabel }}</span>
      </button>
    </header>

    <main class="main-content">
      <RouterView />
    </main>

    <footer class="site-footer">
      <span>Vite + Vue 3 项目模板</span>
      <span>Pinia · Vue Router · Axios</span>
    </footer>
  </div>
</template>

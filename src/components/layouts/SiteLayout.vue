<script setup>
import { computed, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { House, Info, Moon, Settings2, Sun, Zap } from '@lucide/vue'
import { useAppStore } from '@/stores/app'
import ThemeSettingsDrawer from './ThemeSettingsDrawer.vue'

const appStore = useAppStore()
const drawerVisible = ref(false)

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

      <div class="header-actions">
        <button class="theme-toggle" type="button" @click="appStore.toggleTheme">
          <component :is="themeIcon" :size="15" />
          <span>{{ themeLabel }}</span>
        </button>

        <el-button
          class="settings-button"
          text
          bg
          circle
          :icon="Settings2"
          aria-label="界面设置"
          @click="drawerVisible = true"
        />
      </div>
    </header>

    <main class="main-content">
      <RouterView />
    </main>

    <footer class="site-footer">
      <span>Vite + Vue 3 项目模板</span>
      <span>Pinia · Vue Router · Element Plus</span>
    </footer>

    <ThemeSettingsDrawer v-model="drawerVisible" />
  </div>
</template>

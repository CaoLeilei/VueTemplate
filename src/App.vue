<script setup>
import { computed, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { House, Info, Moon, Settings2, Sun, Zap } from '@lucide/vue'
import { useAppStore } from '@/stores/app'
import { THEME_PRESETS } from '@/utils/theme'

const appStore = useAppStore()
const drawerVisible = ref(false)
const presetColors = THEME_PRESETS.map((item) => item.value)

const themeLabel = computed(() => (appStore.isDark ? '切换浅色' : '切换深色'))
const themeIcon = computed(() => (appStore.isDark ? Sun : Moon))

function handleModeChange(value) {
  appStore.setTheme(value ? 'dark' : 'light')
}

function resetAll() {
  appStore.setTheme('light')
  appStore.resetUiTheme()
}
</script>

<template>
  <el-config-provider :locale="zhCn" :size="appStore.uiTheme.componentSize">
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
    </div>

    <el-drawer v-model="drawerVisible" title="界面设置" size="360px" class="theme-drawer">
      <el-form label-position="top">
        <el-form-item label="外观模式">
          <div class="setting-row">
            <component :is="themeIcon" :size="18" />
            <el-switch
              :model-value="appStore.isDark"
              active-text="深色"
              inactive-text="浅色"
              @change="handleModeChange"
            />
          </div>
        </el-form-item>

        <el-form-item label="主题色">
          <div class="setting-row">
            <el-color-picker
              v-model="appStore.uiTheme.primaryColor"
              :predefine="presetColors"
              color-format="hex"
            />
            <div class="color-presets">
              <button
                v-for="preset in THEME_PRESETS"
                :key="preset.value"
                class="color-swatch"
                :class="{ active: appStore.uiTheme.primaryColor.toLowerCase() === preset.value.toLowerCase() }"
                :style="{ backgroundColor: preset.value }"
                type="button"
                :title="preset.name"
                :aria-label="preset.name"
                @click="appStore.setUiTheme({ primaryColor: preset.value })"
              />
            </div>
          </div>
        </el-form-item>

        <el-form-item :label="`卡片圆角 ${appStore.uiTheme.borderRadius}px`">
          <el-slider v-model="appStore.uiTheme.borderRadius" :min="0" :max="24" :step="1" />
        </el-form-item>

        <el-form-item :label="`基础字号 ${appStore.uiTheme.fontSize}px`">
          <el-slider v-model="appStore.uiTheme.fontSize" :min="12" :max="18" :step="1" />
        </el-form-item>

        <el-form-item label="组件尺寸">
          <el-select v-model="appStore.uiTheme.componentSize" style="width: 100%">
            <el-option label="大号" value="large" />
            <el-option label="默认" value="default" />
            <el-option label="小号" value="small" />
          </el-select>
        </el-form-item>

        <el-alert
          class="drawer-tip"
          type="info"
          :closable="false"
          show-icon
          title="配置会实时生效并保存在本地。"
        />
      </el-form>

      <template #footer>
        <div class="drawer-footer">
          <el-button @click="resetAll">恢复默认</el-button>
          <el-button type="primary" @click="drawerVisible = false">完成</el-button>
        </div>
      </template>
    </el-drawer>
  </el-config-provider>
</template>

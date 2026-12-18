<script setup>
import { computed } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { useAppStore } from '@/stores/app'
import { THEME_PRESETS } from '@/utils/theme'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const appStore = useAppStore()
const presetColors = THEME_PRESETS.map((item) => item.value)

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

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
  <el-drawer v-model="visible" title="界面设置" size="360px" class="theme-drawer">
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
        <el-button type="primary" @click="visible = false">完成</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup>
import { RouterView } from 'vue-router'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>

<template>
  <el-config-provider :locale="zhCn" :size="appStore.uiTheme.componentSize">
    <RouterView />
  </el-config-provider>
</template>

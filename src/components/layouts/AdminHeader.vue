<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ChevronDown,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings2,
  Sun,
  UserRound
} from '@lucide/vue'
import { useAppStore } from '@/stores/app'
import AdminBreadcrumb from './AdminBreadcrumb.vue'

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle', 'open-settings'])

const router = useRouter()
const appStore = useAppStore()

const collapseIcon = computed(() => (props.collapsed ? PanelLeftOpen : PanelLeftClose))
const themeIcon = computed(() => (appStore.isDark ? Sun : Moon))

async function handleCommand(command) {
  if (command === 'logout') {
    try {
      await ElMessageBox.confirm('确认退出当前账号吗？', '退出登录', {
        type: 'warning',
        confirmButtonText: '退出',
        cancelButtonText: '取消'
      })
      appStore.clearToken()
      ElMessage.success('已退出登录')
      router.push('/login')
    } catch {
      return
    }
  }
}
</script>

<template>
  <header class="admin-header">
    <div class="header-left">
      <button class="header-icon-button" type="button" aria-label="切换侧边栏" @click="emit('toggle')">
        <component :is="collapseIcon" :size="18" />
      </button>
      <AdminBreadcrumb />
    </div>

    <div class="header-right">
      <button class="header-icon-button" type="button" aria-label="切换主题" @click="appStore.toggleTheme">
        <component :is="themeIcon" :size="17" />
      </button>

      <el-button
        text
        bg
        circle
        :icon="Settings2"
        aria-label="界面设置"
        @click="emit('open-settings')"
      />

      <el-dropdown @command="handleCommand">
        <span class="admin-user">
          <el-avatar :size="30">A</el-avatar>
          <span class="admin-user-name">管理员</span>
          <ChevronDown :size="14" />
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">
              <UserRound :size="15" />个人中心
            </el-dropdown-item>
            <el-dropdown-item command="logout" divided>
              <LogOut :size="15" />退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<style lang="less" scoped>
.admin-header {
  display: flex;
  height: 64px;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid var(--border);
  background: var(--header-bg);
  backdrop-filter: blur(16px);
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-icon-button {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-solid);
  color: var(--text);
  cursor: pointer;

  &:hover {
    color: var(--primary);
  }
}

.admin-user {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 10px;
  cursor: pointer;
  outline: none;

  &:hover {
    background: rgba(79, 70, 229, 0.08);
  }
}

.admin-user-name {
  font-size: 14px;
  font-weight: 600;
}

@media (max-width: 640px) {
  .admin-header {
    padding: 0 16px;
  }

  .admin-user-name {
    display: none;
  }
}
</style>

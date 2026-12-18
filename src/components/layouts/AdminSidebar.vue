<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  LayoutDashboard,
  ListTree,
  ScrollText,
  Settings2,
  ShieldCheck,
  Users,
  Zap
} from '@lucide/vue'

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()
const activeMenu = computed(() => route.path)

const menus = [
  {
    index: '/admin/dashboard',
    title: '控制台',
    icon: LayoutDashboard
  },
  {
    index: '/admin/system',
    title: '系统管理',
    icon: Settings2,
    children: [
      { index: '/admin/system/settings', title: '系统设置' },
      { index: '/admin/system/users', title: '用户管理' },
      { index: '/admin/system/roles', title: '角色管理' },
      { index: '/admin/system/menus', title: '菜单管理' },
      { index: '/admin/system/logs', title: '操作日志' }
    ]
  }
]
</script>

<template>
  <aside class="admin-sidebar" :class="{ collapsed: props.collapsed }">
    <RouterLink class="admin-brand" to="/admin/dashboard">
      <span class="admin-brand-mark"><Zap :size="18" :stroke-width="2.4" /></span>
      <span v-if="!props.collapsed" class="admin-brand-name">Vue Admin</span>
    </RouterLink>

    <el-menu
      class="admin-menu"
      :default-active="activeMenu"
      :collapse="props.collapsed"
      :router="true"
    >
      <template v-for="item in menus" :key="item.index">
        <el-sub-menu v-if="item.children" :index="item.index">
          <template #title>
            <component :is="item.icon" :size="17" />
            <span>{{ item.title }}</span>
          </template>
          <el-menu-item
            v-for="child in item.children"
            :key="child.index"
            :index="child.index"
          >
            {{ child.title }}
          </el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="item.index">
          <component :is="item.icon" :size="17" />
          <template #title>{{ item.title }}</template>
        </el-menu-item>
      </template>
    </el-menu>

    <div v-if="!props.collapsed" class="sidebar-footer">VueTemplate Admin</div>
  </aside>
</template>

<style lang="less" scoped>
.admin-sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 20;
  display: flex;
  width: 220px;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--surface-solid);
  transition: width 0.25s ease;

  &.collapsed {
    width: 64px;
  }
}

.admin-brand {
  display: flex;
  height: 64px;
  align-items: center;
  gap: 10px;
  padding: 0 18px;
  border-bottom: 1px solid var(--border);
  color: var(--text);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.admin-brand-mark {
  display: grid;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--app-primary), #22d3ee);
  color: #ffffff;
}

.admin-menu {
  --el-menu-bg-color: transparent;
  --el-menu-text-color: var(--muted);
  --el-menu-active-color: var(--primary);
  --el-menu-item-height: 42px;
  --el-menu-item-hover-fill: transparent;
  --el-menu-base-level-padding: 12px;

  flex: 1;
  padding: 12px 10px;
  border-right: 0;

  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    height: 42px;
    margin: 4px 0;
    border-radius: 6px;
    color: var(--muted);
    line-height: 42px;
    transition: background-color 0.2s ease, color 0.2s ease;

    &:hover {
      background: rgba(79, 70, 229, 0.08);
      color: var(--primary);
    }
  }

  :deep(.el-menu-item.is-active),
  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    background: rgba(79, 70, 229, 0.12);
    color: var(--primary);
    font-weight: 600;
  }

  :deep(.el-sub-menu .el-menu-item) {
    min-width: 0;
    padding-left: 42px !important;
  }

  :global(.admin-menu.el-menu--collapse > .el-menu-item),
  :global(.admin-menu.el-menu--collapse > .el-sub-menu > .el-sub-menu__title) {
    justify-content: center;
    padding: 0 !important;
  }
}

.sidebar-footer {
  padding: 18px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 12px;
  text-align: center;
}
</style>

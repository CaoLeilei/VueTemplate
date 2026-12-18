<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import AdminSidebar from './AdminSidebar.vue'
import AdminHeader from './AdminHeader.vue'
import ThemeSettingsDrawer from './ThemeSettingsDrawer.vue'

const collapsed = ref(false)
const settingsVisible = ref(false)
</script>

<template>
  <div class="admin-layout">
    <AdminSidebar :collapsed="collapsed" />

    <div class="admin-main" :class="{ expanded: collapsed }">
      <AdminHeader
        :collapsed="collapsed"
        @toggle="collapsed = !collapsed"
        @open-settings="settingsVisible = true"
      />
      <main class="admin-content">
        <RouterView />
      </main>
    </div>

    <ThemeSettingsDrawer v-model="settingsVisible" />
  </div>
</template>

<style lang="less" scoped>
.admin-layout {
  min-height: 100vh;
  background: var(--bg);
}

.admin-main {
  min-height: 100vh;
  margin-left: 220px;
  transition: margin-left 0.25s ease;

  &.expanded {
    margin-left: 64px;
  }
}

.admin-content {
  min-height: calc(100vh - 64px);
  padding: 24px;
}

@media (max-width: 760px) {
  .admin-main,
  .admin-main.expanded {
    margin-left: 64px;
  }

  .admin-content {
    padding: 16px;
  }
}
</style>

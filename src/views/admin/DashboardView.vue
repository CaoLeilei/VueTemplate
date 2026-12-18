<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ListTree, ScrollText, ShieldCheck, Users, Zap } from '@lucide/vue'
import { fetchDashboardStats, fetchLogs } from '@/api/system'

const stats = ref([])
const logs = ref([])

onMounted(async () => {
  const [data, recentLogs] = await Promise.all([
    fetchDashboardStats(),
    fetchLogs({})
  ])

  stats.value = [
    { label: '用户总数', value: data.users, icon: Users, color: '#4f46e5' },
    { label: '角色数量', value: data.roles, icon: ShieldCheck, color: '#0891b2' },
    { label: '菜单数量', value: data.menus, icon: ListTree, color: '#16a34a' },
    { label: '操作日志', value: data.logs, icon: ScrollText, color: '#ea580c' }
  ]
  logs.value = recentLogs.slice(0, 5)
})
</script>

<template>
  <section class="dashboard-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">Dashboard</p>
        <h1>控制台</h1>
        <p>欢迎使用 VueTemplate 管理后台，这里是系统运行概览。</p>
      </div>
      <RouterLink class="goto-link" to="/admin/system/settings">
        <Zap :size="16" />进入系统设置
      </RouterLink>
    </div>

    <div class="stat-grid">
      <article v-for="item in stats" :key="item.label" class="stat-card">
        <span class="stat-icon" :style="{ color: item.color, backgroundColor: `${item.color}1f` }">
          <component :is="item.icon" :size="20" />
        </span>
        <div>
          <p>{{ item.label }}</p>
          <strong>{{ item.value }}</strong>
        </div>
      </article>
    </div>

    <div class="dashboard-grid">
      <article class="panel quick-panel">
        <h2>快捷入口</h2>
        <div class="quick-grid">
          <RouterLink to="/admin/system/users">
            <Users :size="18" />用户管理
          </RouterLink>
          <RouterLink to="/admin/system/roles">
            <ShieldCheck :size="18" />角色管理
          </RouterLink>
          <RouterLink to="/admin/system/menus">
            <ListTree :size="18" />菜单管理
          </RouterLink>
          <RouterLink to="/admin/system/logs">
            <ScrollText :size="18" />操作日志
          </RouterLink>
        </div>
      </article>

      <article class="panel log-panel">
        <div class="panel-title">
          <h2>最近操作</h2>
          <RouterLink to="/admin/system/logs">查看全部</RouterLink>
        </div>
        <ul class="log-list">
          <li v-for="log in logs" :key="log.id">
            <span class="log-dot" :class="log.status" />
            <div>
              <strong>{{ log.action }}</strong>
              <p>{{ log.operator }} · {{ log.module }} · {{ log.createdAt }}</p>
            </div>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style lang="less" scoped>
.page-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;

  h1 {
    margin: 0 0 8px;
    font-size: 28px;
  }

  > div > p:last-child {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
  }
}

.goto-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface-solid);
  box-shadow: var(--shadow);

  p {
    margin: 0 0 4px;
    color: var(--muted);
    font-size: 13px;
  }

  strong {
    font-size: 26px;
  }
}

.stat-icon {
  display: grid;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 12px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 20px;
}

.panel {
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface-solid);
  box-shadow: var(--shadow);

  h2 {
    margin: 0 0 18px;
    font-size: 18px;
  }
}

.quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  a {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 16px;
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--text);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
  }
}

.panel-title {
  display: flex;
  align-items: center;
  justify-content: space-between;

  a {
    color: var(--primary);
    font-size: 13px;
    text-decoration: none;
  }
}

.log-list {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: 14px;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: 12px;
  }
}

.log-dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #10b981;

  &.failed {
    background: #ef4444;
  }
}

@media (max-width: 1100px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .stat-grid,
  .quick-grid {
    grid-template-columns: 1fr;
  }
}
</style>

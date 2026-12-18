import { createRouter, createWebHistory } from 'vue-router'
import SiteLayout from '@/components/layouts/SiteLayout.vue'
import AdminLayout from '@/components/layouts/AdminLayout.vue'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import LoginView from '@/views/Login.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import DashboardView from '@/views/admin/DashboardView.vue'
import SystemSettingsView from '@/views/system/SystemSettingsView.vue'
import UserManagementView from '@/views/system/UserManagementView.vue'
import RoleManagementView from '@/views/system/RoleManagementView.vue'
import MenuManagementView from '@/views/system/MenuManagementView.vue'
import OperationLogView from '@/views/system/OperationLogView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: SiteLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
          meta: { title: '首页' }
        },
        {
          path: 'about',
          name: 'about',
          component: AboutView,
          meta: { title: '关于' }
        },
        {
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: NotFoundView,
          meta: { title: '页面未找到' }
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { title: '登录' }
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      redirect: '/admin/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'admin-dashboard',
          component: DashboardView,
          meta: { title: '控制台' }
        },
        {
          path: 'system',
          name: 'system',
          redirect: '/admin/system/settings',
          meta: { title: '系统管理' },
          children: [
            {
              path: 'settings',
              name: 'system-settings',
              component: SystemSettingsView,
              meta: { title: '系统设置' }
            },
            {
              path: 'users',
              name: 'system-users',
              component: UserManagementView,
              meta: { title: '用户管理' }
            },
            {
              path: 'roles',
              name: 'system-roles',
              component: RoleManagementView,
              meta: { title: '角色管理' }
            },
            {
              path: 'menus',
              name: 'system-menus',
              component: MenuManagementView,
              meta: { title: '菜单管理' }
            },
            {
              path: 'logs',
              name: 'system-logs',
              component: OperationLogView,
              meta: { title: '操作日志' }
            }
          ]
        },
        {
          path: ':pathMatch(.*)*',
          name: 'admin-not-found',
          component: NotFoundView,
          meta: { title: '页面未找到' }
        }
      ]
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

router.beforeEach((to) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  if (!requiresAuth || typeof window === 'undefined') return true

  const token =
    window.localStorage.getItem('vue-template-token') ||
    window.sessionStorage.getItem('vue-template-token')

  if (!token) {
    return {
      path: '/login',
      query: { redirect: to.fullPath }
    }
  }

  return true
})

router.afterEach((to) => {
  document.title = `${to.meta.title || 'VueTemplate'} | VueTemplate`
})

export default router

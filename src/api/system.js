function delay(ms = 280) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

let settings = {
  siteName: 'VueTemplate Admin',
  siteDescription: '基于 Vite、Vue 3 与 Element Plus 的管理后台模板',
  icp: '粤ICP备00000000号',
  allowRegister: true,
  enableCaptcha: false,
  defaultRole: 'user',
  sessionTimeout: 30
}

const users = [
  { id: 1, username: 'admin', name: '系统管理员', email: 'admin@example.com', role: '超级管理员', status: 'active', createdAt: '2026-01-12 09:30' },
  { id: 2, username: 'manager', name: '运维经理', email: 'manager@example.com', role: '管理员', status: 'active', createdAt: '2026-02-08 14:22' },
  { id: 3, username: 'lisi', name: '李四', email: 'lisi@example.com', role: '普通用户', status: 'active', createdAt: '2026-03-16 11:05' },
  { id: 4, username: 'wangwu', name: '王五', email: 'wangwu@example.com', role: '普通用户', status: 'disabled', createdAt: '2026-04-02 16:48' },
  { id: 5, username: 'zhaoliu', name: '赵六', email: 'zhaoliu@example.com', role: '审计员', status: 'active', createdAt: '2026-05-21 10:17' },
  { id: 6, username: 'sunqi', name: '孙七', email: 'sunqi@example.com', role: '普通用户', status: 'active', createdAt: '2026-06-11 08:56' }
]

const roles = [
  { id: 1, name: '超级管理员', code: 'super_admin', description: '拥有系统全部权限', userCount: 1, status: 'active', permissions: ['dashboard', 'system', 'system:settings', 'system:users', 'system:roles', 'system:menus', 'system:logs'] },
  { id: 2, name: '管理员', code: 'admin', description: '可管理用户与系统配置', userCount: 1, status: 'active', permissions: ['dashboard', 'system', 'system:settings', 'system:users', 'system:roles', 'system:menus'] },
  { id: 3, name: '审计员', code: 'auditor', description: '仅可查看操作日志', userCount: 1, status: 'active', permissions: ['dashboard', 'system', 'system:logs'] },
  { id: 4, name: '普通用户', code: 'user', description: '基础业务访问权限', userCount: 3, status: 'active', permissions: ['dashboard'] }
]

const menus = [
  {
    id: 1,
    name: '控制台',
    type: 'menu',
    path: '/admin/dashboard',
    icon: 'LayoutDashboard',
    sort: 1,
    status: 'active',
    children: []
  },
  {
    id: 2,
    name: '系统管理',
    type: 'directory',
    path: '/admin/system',
    icon: 'Settings2',
    sort: 2,
    status: 'active',
    children: [
      { id: 21, name: '系统设置', type: 'menu', path: '/admin/system/settings', icon: 'Settings', sort: 1, status: 'active' },
      { id: 22, name: '用户管理', type: 'menu', path: '/admin/system/users', icon: 'Users', sort: 2, status: 'active' },
      { id: 23, name: '角色管理', type: 'menu', path: '/admin/system/roles', icon: 'ShieldCheck', sort: 3, status: 'active' },
      { id: 24, name: '菜单管理', type: 'menu', path: '/admin/system/menus', icon: 'ListTree', sort: 4, status: 'active' },
      { id: 25, name: '操作日志', type: 'menu', path: '/admin/system/logs', icon: 'ScrollText', sort: 5, status: 'active' }
    ]
  }
]

const logs = [
  { id: 1, operator: 'admin', module: '系统设置', action: '更新系统参数', ip: '192.168.1.10', status: 'success', createdAt: '2026-12-18 10:24' },
  { id: 2, operator: 'manager', module: '用户管理', action: '禁用用户 wangwu', ip: '192.168.1.24', status: 'success', createdAt: '2026-12-18 09:16' },
  { id: 3, operator: 'lisi', module: '登录', action: '登录失败', ip: '203.0.113.8', status: 'failed', createdAt: '2026-12-17 18:42' },
  { id: 4, operator: 'admin', module: '角色管理', action: '新增角色 审计员', ip: '192.168.1.10', status: 'success', createdAt: '2026-12-17 15:08' },
  { id: 5, operator: 'zhaoliu', module: '操作日志', action: '导出日志', ip: '192.168.1.31', status: 'success', createdAt: '2026-12-16 11:35' },
  { id: 6, operator: 'sunqi', module: '登录', action: '登录成功', ip: '203.0.113.22', status: 'success', createdAt: '2026-12-16 08:50' }
]

export async function fetchSystemSettings() {
  await delay()
  return clone(settings)
}

export async function saveSystemSettings(payload) {
  await delay(400)
  settings = { ...settings, ...payload }
  return clone(settings)
}

export async function fetchUsers(params = {}) {
  await delay()
  const keyword = String(params.keyword || '').trim().toLowerCase()
  const status = params.status || ''
  const page = Number(params.page) || 1
  const pageSize = Number(params.pageSize) || 10

  const filtered = users.filter((user) => {
    const matchKeyword =
      !keyword ||
      user.username.toLowerCase().includes(keyword) ||
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    const matchStatus = !status || user.status === status
    return matchKeyword && matchStatus
  })

  return {
    list: clone(filtered.slice((page - 1) * pageSize, page * pageSize)),
    total: filtered.length
  }
}

export async function createUser(payload) {
  await delay(400)
  const user = {
    id: Date.now(),
    ...payload,
    createdAt: new Date().toLocaleString('zh-CN', { hour12: false })
  }
  users.unshift(user)
  return clone(user)
}

export async function updateUser(id, payload) {
  await delay(400)
  const index = users.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('用户不存在')

  users[index] = { ...users[index], ...payload }
  return clone(users[index])
}

export async function deleteUser(id) {
  await delay(300)
  const index = users.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('用户不存在')

  users.splice(index, 1)
  return true
}

export async function fetchRoles(params = {}) {
  await delay()
  const keyword = String(params.keyword || '').trim().toLowerCase()

  return clone(
    roles.filter((role) =>
      !keyword ||
      role.name.toLowerCase().includes(keyword) ||
      role.code.toLowerCase().includes(keyword)
    )
  )
}

export async function createRole(payload) {
  await delay(400)
  const role = { id: Date.now(), userCount: 0, ...payload }
  roles.unshift(role)
  return clone(role)
}

export async function updateRole(id, payload) {
  await delay(400)
  const index = roles.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('角色不存在')

  roles[index] = { ...roles[index], ...payload }
  return clone(roles[index])
}

export async function deleteRole(id) {
  await delay(300)
  const index = roles.findIndex((item) => item.id === id)
  if (index === -1) throw new Error('角色不存在')

  roles.splice(index, 1)
  return true
}

export async function fetchMenus() {
  await delay()
  return clone(menus)
}

export async function updateMenu(id, payload) {
  await delay(300)
  const target = findMenusRecursive(menus, id)
  if (!target) throw new Error('菜单不存在')

  Object.assign(target, payload)
  return clone(target)
}

function findMenusRecursive(list, id) {
  for (const item of list) {
    if (item.id === id) return item
    if (item.children?.length) {
      const found = findMenusRecursive(item.children, id)
      if (found) return found
    }
  }
  return null
}

export async function fetchLogs(params = {}) {
  await delay()
  const keyword = String(params.keyword || '').trim().toLowerCase()
  const status = params.status || ''

  return clone(
    logs.filter((log) => {
      const matchKeyword =
        !keyword ||
        `${log.operator} ${log.module} ${log.action}`.toLowerCase().includes(keyword)
      const matchStatus = !status || log.status === status
      return matchKeyword && matchStatus
    })
  )
}

function countMenus(list) {
  return list.reduce((total, item) => total + 1 + countMenus(item.children || []), 0)
}

export async function fetchDashboardStats() {
  await delay(200)
  return {
    users: users.length,
    roles: roles.length,
    menus: countMenus(menus),
    logs: logs.length
  }
}

# VueTemplate

这是一个基于 Vite 和 Vue 3 搭建的前端项目模板，已集成状态管理、路由管理和接口请求等基础能力。

## 已集成能力

- Vite 8 + Vue 3
- Less 4：全局样式使用 Less 编写，Vite 原生支持编译
- Vue Router 5：页面路由、404 页面、滚动行为与页面标题
- Pinia 4：全局状态管理示例，包含主题状态和计数器状态
- Axios：请求/响应拦截器、统一错误处理、接口模块示例
- @lucide/vue：图标库，已在导航、按钮和功能卡片中示例使用
- Element Plus 2：UI 组件库，支持明暗模式与运行时主题配置
- 路径别名：`@` 指向 `src`
- 响应式示例页面

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问 `http://localhost:5173`。

生产构建：

```bash
npm run build
npm run preview
```

## 环境变量

复制 `.env.example` 为 `.env.local`，按需修改接口基础地址：

```bash
cp .env.example .env.local
```

```env
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
```

## 目录结构

```text
src/
├── api/              # 接口模块，如示例接口、登录接口与系统管理接口
├── components/
│   └── layouts/      # 前台与后台布局组件
├── router/           # 路由配置
├── stores/           # Pinia 状态模块
├── utils/            # 工具函数，如 Axios 封装与主题变量处理
├── views/
│   ├── admin/        # 后台控制台页面
│   ├── system/       # 系统管理模块页面
│   └── 首页、关于、登录与 404
├── App.vue           # 根组件
├── main.js           # 应用入口
└── style.less        # 全局样式
```

## 接口请求示例

```js
import { fetchPosts } from '@/api/demo'

const posts = await fetchPosts({ _limit: 3 })
```

请求封装位于 `src/utils/request.js`，可在其中统一处理 token、错误码和响应数据格式。

## 图标使用

`@lucide/vue` 已安装。官方推荐从 `@lucide/vue` 按图标名称具名导入，并直接作为 Vue 组件使用，无需全局注册；构建时会自动 tree-shaking，仅打包实际使用的图标。

```vue
<script setup>
import { House } from '@lucide/vue'
</script>

<template>
  <House :size="18" />
</template>
```

## 界面主题配置

项目已集成 Element Plus，并在 `src/main.js` 中全局注册、引入中文语言包和暗色主题样式。

顶部右侧提供两个入口：

- 月亮/太阳按钮：快速切换浅色与深色模式
- 设置按钮：打开界面设置抽屉，调整主题色、卡片圆角、字号和组件尺寸

配置由 `src/stores/app.js` 统一管理，并持久化到 `localStorage`。主题色会自动生成 Element Plus 所需的浅色/深色梯度变量，实现逻辑位于 `src/utils/theme.js`。卡片圆角仅作用于项目自身的卡片与面板，Element Plus 组件圆角保持官方默认的 `4px`。

如需修改默认主题色或预设色板，编辑 `src/utils/theme.js` 中的 `DEFAULT_UI_THEME` 与 `THEME_PRESETS`。

## 样式开发

全局样式入口为 `src/style.less`，可以直接使用 Less 变量、嵌套和混入。组件内如需使用 Less，添加 `lang="less"` 即可：

```vue
<style lang="less" scoped>
.card {
  color: var(--text);
}
</style>
```

## 登录页面

访问 `/login` 可打开登录页面。页面已接入表单校验、记住登录状态、演示账号与登录成功跳转。

演示账号：`admin` / `123456`

登录逻辑位于 `src/api/auth.js`，当前为本地模拟实现；接入真实后端时，将其替换为接口请求即可。

## 管理后台

访问 `/admin` 可进入管理后台。未登录时会自动跳转到 `/login?redirect=...`，登录后可返回原页面。

布局组件位于 `src/components/layouts/`：

- `SiteLayout.vue`：前台站点布局
- `AdminLayout.vue`：后台整体布局
- `AdminSidebar.vue`：侧边栏菜单
- `AdminHeader.vue`：顶部栏、面包屑、用户菜单
- `AdminBreadcrumb.vue`：路由面包屑
- `ThemeSettingsDrawer.vue`：明暗模式与主题配置抽屉

系统管理模块：

- `/admin/system/settings`：系统设置
- `/admin/system/users`：用户管理
- `/admin/system/roles`：角色管理与权限分配
- `/admin/system/menus`：菜单管理
- `/admin/system/logs`：操作日志

页面数据由 `src/api/system.js` 提供本地模拟实现，后续可直接替换为真实接口。

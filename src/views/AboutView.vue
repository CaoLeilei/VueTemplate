<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeft, BookOpen } from '@lucide/vue'
</script>

<template>
  <section class="content-page">
    <p class="eyebrow"><BookOpen :size="14" />Project Guide</p>
    <h1 class="section-title">关于这个模板</h1>
    <p>
      本模板提供一套常见的前端工程基础能力，包括应用入口、页面路由、全局状态、接口请求和全局样式。你可以基于此快速扩展业务页面。
    </p>

    <div class="panel-grid">
      <article class="panel">
        <h2>目录约定</h2>
        <ul class="doc-list">
          <li>
            <strong>src/api</strong>
            <span>按业务模块维护接口函数。</span>
          </li>
          <li>
            <strong>src/router</strong>
            <span>集中维护路由与页面元信息。</span>
          </li>
          <li>
            <strong>src/stores</strong>
            <span>使用 Pinia 管理跨组件状态。</span>
          </li>
          <li>
            <strong>src/utils</strong>
            <span>存放 Axios 封装等通用工具。</span>
          </li>
        </ul>
      </article>

      <article class="panel">
        <h2>常用命令</h2>
        <ul class="doc-list">
          <li>
            <strong>npm run dev</strong>
            <span>启动本地开发服务器。</span>
          </li>
          <li>
            <strong>npm run build</strong>
            <span>生成生产环境构建文件。</span>
          </li>
          <li>
            <strong>npm run preview</strong>
            <span>本地预览构建结果。</span>
          </li>
        </ul>
      </article>
    </div>

    <pre class="code-block"><code>src/
├── api/              # 接口模块
├── components/
│   └── layouts/      # 前台与后台布局组件
├── router/           # 路由配置
├── stores/           # Pinia 状态模块
├── utils/            # 工具函数
├── views/
│   ├── admin/        # 后台控制台
│   └── system/       # 系统管理模块
├── App.vue           # 根组件
├── main.js           # 应用入口
└── style.less        # 全局样式</code></pre>

    <div class="hero-actions">
      <RouterLink class="btn" to="/"><ArrowLeft :size="17" />返回首页</RouterLink>
    </div>
  </section>
</template>

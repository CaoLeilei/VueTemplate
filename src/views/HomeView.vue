<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fetchPosts } from '@/api/demo'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const posts = ref([])
const loading = ref(false)
const error = ref('')
const loaded = ref(false)

async function loadPosts() {
  loading.value = true
  error.value = ''

  try {
    posts.value = await fetchPosts({ _limit: 3 })
    loaded.value = true
  } catch (err) {
    error.value = err.message || '加载失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="hero">
    <p class="eyebrow">Vite + Vue 3 Starter</p>
    <h1>快速开始你的前端项目</h1>
    <p class="hero-description">
      这是一个可直接使用的 Vue 3 项目模板，已经配置好构建工具、路由、状态管理和接口请求，让你专注于业务开发。
    </p>
    <div class="hero-actions">
      <RouterLink class="btn" to="/about">查看项目说明</RouterLink>
      <button class="btn btn-secondary" type="button" :disabled="loading" @click="loadPosts">
        {{ loading ? '请求中...' : '测试接口请求' }}
      </button>
    </div>
  </section>

  <section class="feature-grid">
    <article class="feature-card">
      <span class="feature-icon">V</span>
      <h3>Vite 8</h3>
      <p>快速启动、热更新与开箱即用的生产构建。</p>
    </article>
    <article class="feature-card">
      <span class="feature-icon">R</span>
      <h3>Vue Router 5</h3>
      <p>页面导航、404 兜底与滚动行为配置。</p>
    </article>
    <article class="feature-card">
      <span class="feature-icon">P</span>
      <h3>Pinia 4</h3>
      <p>简洁的全局状态管理，支持组合式写法。</p>
    </article>
    <article class="feature-card">
      <span class="feature-icon">A</span>
      <h3>Axios</h3>
      <p>统一请求封装、拦截器与错误处理。</p>
    </article>
  </section>

  <section class="panel-grid">
    <article class="panel">
      <h2>状态管理示例</h2>
      <p class="panel-description">下面的计数器来自 Pinia store，可以在任意组件中共享状态。</p>
      <div class="counter">
        <div class="counter-value">{{ counter.count }}</div>
        <div class="counter-actions">
          <button type="button" @click="counter.decrement">减少</button>
          <button type="button" @click="counter.increment">增加</button>
          <button type="button" @click="counter.reset">重置</button>
        </div>
      </div>
      <p class="counter-result">计算结果：{{ counter.doubled }}</p>
    </article>

    <article class="panel">
      <h2>接口请求示例</h2>
      <p class="panel-description">点击按钮调用示例接口，体验已封装的 Axios 请求流程。</p>
      <div v-if="error" class="status error">{{ error }}</div>
      <ul v-else-if="posts.length" class="post-list">
        <li v-for="post in posts" :key="post.id" class="post-item">
          <strong>#{{ post.id }} {{ post.title }}</strong>
          <span>{{ post.body }}</span>
        </li>
      </ul>
      <div v-else class="status">
        {{ loading ? '正在请求数据...' : loaded ? '暂无数据' : '点击上方按钮请求示例数据' }}
      </div>
    </article>
  </section>
</template>

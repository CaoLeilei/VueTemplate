<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found">
    <div>
      <div class="not-found-code">404</div>
      <h1>页面未找到</h1>
      <p>你访问的页面不存在，或已被移动。</p>
      <RouterLink class="btn" to="/">返回首页</RouterLink>
    </div>
  </section>
</template>

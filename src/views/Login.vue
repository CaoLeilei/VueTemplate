<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Check, Lock, User, Zap } from '@lucide/vue'
import { login } from '@/api/auth'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const formRef = ref()
const loading = ref(false)
const errorMessage = ref('')

const form = reactive({
  username: '',
  password: '',
  remember: true
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

const redirectPath = computed(() => {
  const target = route.query.redirect
  return typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')
    ? target
    : '/admin/dashboard'
})

async function handleSubmit() {
  try {
    const valid = await formRef.value?.validate().catch(() => false)
    if (!valid) return

    loading.value = true
    errorMessage.value = ''

    const result = await login({
      username: form.username,
      password: form.password
    })

    appStore.setToken(result.token, form.remember)
    ElMessage.success(`欢迎回来，${result.username}`)
    router.push(redirectPath.value)
  } catch (error) {
    errorMessage.value = error.message || '登录失败，请稍后再试'
  } finally {
    loading.value = false
  }
}

function fillDemoAccount() {
  form.username = 'admin'
  form.password = '123456'
}
</script>

<template>
  <section class="login-page">
    <div class="login-card">
      <aside class="login-intro">
        <div class="intro-brand">
          <span class="intro-mark"><Zap :size="18" :stroke-width="2.4" /></span>
          <span>VueTemplate</span>
        </div>

        <h1>欢迎回来</h1>
        <p>登录后可继续使用项目模板中的示例功能。</p>

        <ul class="intro-list">
          <li><Check :size="16" />Vite + Vue 3 工程基础</li>
          <li><Check :size="16" />Pinia 状态与 Element Plus 主题</li>
          <li><Check :size="16" />路由、接口请求与图标体系</li>
        </ul>

        <div class="intro-footer">SECURE · FAST · MODERN</div>
      </aside>

      <div class="login-panel">
        <RouterLink class="back-link" to="/"><ArrowLeft :size="15" />返回首页</RouterLink>

        <div class="panel-heading">
          <h2>账号登录</h2>
          <p>请输入用户名和密码继续</p>
        </div>

        <el-alert
          v-if="errorMessage"
          class="login-error"
          type="error"
          :closable="false"
          show-icon
          :title="errorMessage"
        />

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          @submit.prevent="handleSubmit"
        >
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
              autocomplete="username"
              clearable
            />
          </el-form-item>

          <el-form-item label="密码" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              autocomplete="current-password"
              show-password
            />
          </el-form-item>

          <div class="form-row">
            <el-checkbox v-model="form.remember">记住我</el-checkbox>
            <el-button link type="primary" @click="fillDemoAccount">使用演示账号</el-button>
          </div>

          <el-button
            class="submit-button"
            type="primary"
            native-type="submit"
            :loading="loading"
          >
            登录
          </el-button>
        </el-form>

        <div class="demo-tip">演示账号：admin / 123456</div>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped>
@login-radius: 24px;

.login-page {
  max-width: 980px;
  margin: 0 auto;
  padding: 24px 0;
}

.login-card {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: @login-radius;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.login-intro {
  position: relative;
  overflow: hidden;
  padding: 48px;
  background: linear-gradient(145deg, var(--app-primary), #22d3ee);
  color: #ffffff;

  &::after {
    position: absolute;
    right: -100px;
    bottom: -120px;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.16);
    content: '';
  }
}

.intro-brand {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
}

.intro-mark {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.22);
}

.login-intro h1 {
  position: relative;
  z-index: 1;
  margin: 56px 0 12px;
  font-size: 36px;
  line-height: 1.2;
}

.login-intro > p {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  opacity: 0.88;
}

.intro-list {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 12px;
  margin: 36px 0 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
}

.intro-footer {
  position: relative;
  z-index: 1;
  margin-top: 64px;
  font-size: 12px;
  letter-spacing: 0.16em;
  opacity: 0.72;
}

.login-panel {
  padding: 48px;
  background: var(--surface-solid);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 28px;
  color: var(--muted);
  font-size: 13px;
  text-decoration: none;

  &:hover {
    color: var(--primary);
  }
}

.panel-heading {
  margin-bottom: 28px;

  h2 {
    margin: 0 0 8px;
    font-size: 26px;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
  }
}

.login-error {
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.submit-button {
  width: 100%;
  height: 44px;
}

.demo-tip {
  margin-top: 18px;
  color: var(--muted);
  font-size: 13px;
  text-align: center;
}

@media (max-width: 760px) {
  .login-card {
    grid-template-columns: 1fr;
  }

  .login-intro,
  .login-panel {
    padding: 32px;
  }

  .login-intro h1 {
    margin-top: 32px;
  }

  .intro-footer {
    margin-top: 36px;
  }
}
</style>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchSystemSettings, saveSystemSettings } from '@/api/system'

const formRef = ref()
const loading = ref(false)

const form = reactive({
  siteName: '',
  siteDescription: '',
  icp: '',
  allowRegister: true,
  enableCaptcha: false,
  defaultRole: 'user',
  sessionTimeout: 30
})

const rules = {
  siteName: [{ required: true, message: '请输入站点名称', trigger: 'blur' }],
  sessionTimeout: [{ required: true, message: '请输入会话超时时间', trigger: 'blur' }]
}

onMounted(async () => {
  Object.assign(form, await fetchSystemSettings())
})

async function handleSave() {
  try {
    const valid = await formRef.value?.validate().catch(() => false)
    if (!valid) return

    loading.value = true
    await saveSystemSettings({ ...form })
    ElMessage.success('系统设置已保存')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="settings-page">
    <div class="page-heading">
      <p class="eyebrow">System</p>
      <h1>系统设置</h1>
      <p>配置站点基础信息、注册策略与会话安全参数。</p>
    </div>

    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      class="settings-form"
    >
      <el-card shadow="never">
        <template #header>基础信息</template>
        <el-row :gutter="20">
          <el-col :xs="24" :md="12">
            <el-form-item label="站点名称" prop="siteName">
              <el-input v-model="form.siteName" placeholder="请输入站点名称" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :md="12">
            <el-form-item label="备案信息">
              <el-input v-model="form.icp" placeholder="请输入备案信息" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="站点描述">
              <el-input v-model="form.siteDescription" type="textarea" :rows="3" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <el-card shadow="never" class="second-card">
        <template #header>安全策略</template>
        <el-row :gutter="20">
          <el-col :xs="24" :md="12">
            <el-form-item label="默认角色">
              <el-select v-model="form.defaultRole" style="width: 100%">
                <el-option label="普通用户" value="user" />
                <el-option label="管理员" value="admin" />
                <el-option label="审计员" value="auditor" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :md="12">
            <el-form-item label="会话超时（分钟）" prop="sessionTimeout">
              <el-input-number v-model="form.sessionTimeout" :min="5" :max="480" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :md="12">
            <el-form-item label="开放注册">
              <el-switch v-model="form.allowRegister" active-text="开启" inactive-text="关闭" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :md="12">
            <el-form-item label="启用验证码">
              <el-switch v-model="form.enableCaptcha" active-text="开启" inactive-text="关闭" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <div class="form-actions">
        <el-button type="primary" :loading="loading" @click="handleSave">保存设置</el-button>
      </div>
    </el-form>
  </section>
</template>

<style lang="less" scoped>
.page-heading {
  margin-bottom: 24px;

  h1 {
    margin: 0 0 8px;
    font-size: 28px;
  }

  > p:last-child {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
  }
}

.settings-form {
  max-width: 960px;
}

.second-card {
  margin-top: 20px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>

<script setup>
import { nextTick, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Pencil, Plus, RefreshCw, Search, Trash2 } from '@lucide/vue'
import {
  createRole,
  deleteRole,
  fetchRoles,
  updateRole
} from '@/api/system'

const permissionTree = [
  {
    id: 'dashboard',
    label: '控制台'
  },
  {
    id: 'system',
    label: '系统管理',
    children: [
      { id: 'system:settings', label: '系统设置' },
      { id: 'system:users', label: '用户管理' },
      { id: 'system:roles', label: '角色管理' },
      { id: 'system:menus', label: '菜单管理' },
      { id: 'system:logs', label: '操作日志' }
    ]
  }
]

const roles = ref([])
const keyword = ref('')
const loading = ref(false)

const dialogVisible = ref(false)
const submitting = ref(false)
const editingId = ref(null)
const formRef = ref()
const treeRef = ref()

const form = reactive({
  name: '',
  code: '',
  description: '',
  status: 'active',
  permissions: []
})

const rules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色标识', trigger: 'blur' }]
}

function statusType(status) {
  return status === 'active' ? 'success' : 'info'
}

function statusText(status) {
  return status === 'active' ? '启用' : '禁用'
}

async function loadRoles() {
  loading.value = true
  try {
    const result = await fetchRoles({ keyword: keyword.value })
    roles.value = result
  } finally {
    loading.value = false
  }
}

function resetForm() {
  Object.assign(form, {
    name: '',
    code: '',
    description: '',
    status: 'active',
    permissions: []
  })
  editingId.value = null
}

async function openCreate() {
  resetForm()
  dialogVisible.value = true
  await nextTick()
  treeRef.value?.setCheckedKeys([], false)
}

async function openEdit(row) {
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    code: row.code,
    description: row.description,
    status: row.status,
    permissions: row.permissions || []
  })
  dialogVisible.value = true
  await nextTick()
  treeRef.value?.setCheckedKeys(form.permissions, false)
}

async function handleSubmit() {
  try {
    const valid = await formRef.value?.validate().catch(() => false)
    if (!valid) return

    submitting.value = true
    const payload = {
      ...form,
      permissions: treeRef.value?.getCheckedKeys() || []
    }

    if (editingId.value) {
      await updateRole(editingId.value, payload)
      ElMessage.success('角色已更新')
    } else {
      await createRole(payload)
      ElMessage.success('角色已创建')
    }

    dialogVisible.value = false
    await loadRoles()
  } finally {
    submitting.value = false
  }
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(`确认删除角色「${row.name}」吗？`, '删除角色', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    })
    await deleteRole(row.id)
    ElMessage.success('角色已删除')
    await loadRoles()
  } catch {
    return
  }
}

onMounted(loadRoles)
</script>

<template>
  <section class="role-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">System</p>
        <h1>角色管理</h1>
        <p>维护角色信息并分配菜单权限。</p>
      </div>
      <el-button type="primary" :icon="Plus" @click="openCreate">新增角色</el-button>
    </div>

    <el-card shadow="never" class="table-card">
      <div class="toolbar">
        <el-input
          v-model="keyword"
          placeholder="搜索角色名称或标识"
          clearable
          :prefix-icon="Search"
          style="width: 260px"
          @keyup.enter="loadRoles"
        />
        <el-button :icon="Search" @click="loadRoles">查询</el-button>
        <el-button :icon="RefreshCw" @click="keyword = ''; loadRoles()">重置</el-button>
      </div>

      <el-table v-loading="loading" :data="roles" stripe style="width: 100%">
        <el-table-column prop="name" label="角色名称" min-width="140" />
        <el-table-column prop="code" label="角色标识" min-width="140" />
        <el-table-column prop="description" label="描述" min-width="220" />
        <el-table-column prop="userCount" label="用户数" width="100" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" effect="light">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :icon="Pencil" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" :icon="Trash2" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="editingId ? '编辑角色' : '新增角色'" width="560px">
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        @submit.prevent="handleSubmit"
      >
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="角色名称" prop="name">
              <el-input v-model="form.name" placeholder="请输入角色名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="角色标识" prop="code">
              <el-input v-model="form.code" placeholder="请输入角色标识" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" active-value="active" inactive-value="disabled" active-text="启用" inactive-text="禁用" />
        </el-form-item>
        <el-form-item label="菜单权限">
          <el-tree
            ref="treeRef"
            :data="permissionTree"
            node-key="id"
            show-checkbox
            default-expand-all
            :props="{ children: 'children', label: 'label' }"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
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

  p:last-child {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
  }
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

@media (max-width: 640px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .toolbar > * {
    width: 100%;
  }
}
</style>

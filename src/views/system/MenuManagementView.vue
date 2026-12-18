<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Pencil, Plus, RefreshCw } from '@lucide/vue'
import { fetchMenus, updateMenu } from '@/api/system'

const menus = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const submitting = ref(false)
const editingId = ref(null)

const form = reactive({
  name: '',
  type: 'menu',
  path: '',
  icon: '',
  sort: 1,
  status: 'active'
})

async function loadMenus() {
  loading.value = true
  try {
    menus.value = await fetchMenus()
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingId.value = null
  Object.assign(form, {
    name: '',
    type: 'menu',
    path: '',
    icon: '',
    sort: 1,
    status: 'active'
  })
  dialogVisible.value = true
}

function openEdit(row) {
  editingId.value = row.id
  Object.assign(form, {
    name: row.name,
    type: row.type,
    path: row.path,
    icon: row.icon,
    sort: row.sort,
    status: row.status
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  submitting.value = true
  try {
    await updateMenu(editingId.value, { ...form })
    ElMessage.success('菜单已保存')
    dialogVisible.value = false
    await loadMenus()
  } finally {
    submitting.value = false
  }
}

async function handleStatusChange(row, value) {
  await updateMenu(row.id, { status: value })
  ElMessage.success(`菜单已${value === 'active' ? '启用' : '禁用'}`)
  await loadMenus()
}

function statusType(status) {
  return status === 'active' ? 'success' : 'info'
}

function typeText(type) {
  return type === 'directory' ? '目录' : '菜单'
}

onMounted(loadMenus)
</script>

<template>
  <section class="menu-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">System</p>
        <h1>菜单管理</h1>
        <p>维护后台导航菜单与目录结构。</p>
      </div>
      <div class="heading-actions">
        <el-button :icon="RefreshCw" @click="loadMenus">刷新</el-button>
        <el-button type="primary" :icon="Plus" @click="openCreate">新增菜单</el-button>
      </div>
    </div>

    <el-card shadow="never" class="table-card">
      <el-table
        v-loading="loading"
        :data="menus"
        row-key="id"
        default-expand-all
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
        style="width: 100%"
      >
        <el-table-column prop="name" label="菜单名称" min-width="200" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag effect="plain">{{ typeText(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由地址" min-width="220" />
        <el-table-column prop="icon" label="图标" min-width="140" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-switch
              :model-value="row.status"
              active-value="active"
              inactive-value="disabled"
              @change="(value) => handleStatusChange(row, value)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :icon="Pencil" @click="openEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="editingId ? '编辑菜单' : '新增菜单'" width="520px">
      <el-form :model="form" label-position="top" @submit.prevent="handleSubmit">
        <el-form-item label="菜单名称">
          <el-input v-model="form.name" placeholder="请输入菜单名称" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="类型">
              <el-select v-model="form.type" style="width: 100%">
                <el-option label="菜单" value="menu" />
                <el-option label="目录" value="directory" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序">
              <el-input-number v-model="form.sort" :min="1" :max="999" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="路由地址">
          <el-input v-model="form.path" placeholder="例如 /admin/system/users" />
        </el-form-item>
        <el-form-item label="图标名称">
          <el-input v-model="form.icon" placeholder="例如 Settings2" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" active-value="active" inactive-value="disabled" active-text="启用" inactive-text="禁用" />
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

.heading-actions {
  display: flex;
  gap: 12px;
}

@media (max-width: 640px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>

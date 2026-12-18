<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { RefreshCw, Search } from '@lucide/vue'
import { fetchLogs } from '@/api/system'

const keyword = ref('')
const status = ref('')
const loading = ref(false)
const logs = ref([])
const detailVisible = ref(false)
const currentLog = ref(null)

async function loadLogs() {
  loading.value = true
  try {
    logs.value = await fetchLogs({ keyword: keyword.value, status: status.value })
  } finally {
    loading.value = false
  }
}

function resetQuery() {
  keyword.value = ''
  status.value = ''
  loadLogs()
}

function openDetail(row) {
  currentLog.value = row
  detailVisible.value = true
}

function statusType(value) {
  return value === 'success' ? 'success' : 'danger'
}

function statusText(value) {
  return value === 'success' ? '成功' : '失败'
}

onMounted(loadLogs)
</script>

<template>
  <section class="log-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">System</p>
        <h1>操作日志</h1>
        <p>查看系统内的关键操作记录。</p>
      </div>
      <el-button :icon="RefreshCw" @click="loadLogs">刷新</el-button>
    </div>

    <el-card shadow="never" class="table-card">
      <div class="toolbar">
        <el-input
          v-model="keyword"
          placeholder="搜索操作人、模块或动作"
          clearable
          :prefix-icon="Search"
          style="width: 280px"
          @keyup.enter="loadLogs"
        />
        <el-select v-model="status" placeholder="全部结果" clearable style="width: 140px">
          <el-option label="成功" value="success" />
          <el-option label="失败" value="failed" />
        </el-select>
        <el-button :icon="Search" @click="loadLogs">查询</el-button>
        <el-button :icon="RefreshCw" @click="resetQuery">重置</el-button>
        <el-button type="primary" plain @click="ElMessage.info('演示环境暂不支持导出')">导出</el-button>
      </div>

      <el-table v-loading="loading" :data="logs" stripe style="width: 100%">
        <el-table-column prop="operator" label="操作人" min-width="120" />
        <el-table-column prop="module" label="模块" min-width="130" />
        <el-table-column prop="action" label="操作动作" min-width="200" />
        <el-table-column prop="ip" label="IP 地址" min-width="150" />
        <el-table-column label="结果" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" effect="light">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="操作时间" min-width="180" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="detailVisible" title="日志详情" width="480px">
      <el-descriptions v-if="currentLog" :column="1" border>
        <el-descriptions-item label="操作人">{{ currentLog.operator }}</el-descriptions-item>
        <el-descriptions-item label="模块">{{ currentLog.module }}</el-descriptions-item>
        <el-descriptions-item label="动作">{{ currentLog.action }}</el-descriptions-item>
        <el-descriptions-item label="IP 地址">{{ currentLog.ip }}</el-descriptions-item>
        <el-descriptions-item label="结果">{{ statusText(currentLog.status) }}</el-descriptions-item>
        <el-descriptions-item label="操作时间">{{ currentLog.createdAt }}</el-descriptions-item>
      </el-descriptions>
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

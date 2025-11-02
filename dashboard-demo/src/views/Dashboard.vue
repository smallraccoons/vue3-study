<!-- 修复后的模板 -->
<template>
  <div class="dashboard">
    <h2>环境监测仪表盘</h2>
    
    <!-- 筛选面板 -->
    <filter-panel 
      :theme="theme" 
      @change-range="handleRangeChange"
    />
    
    <!-- 加载状态 -->
    <ui-loading v-if="loading" :theme="theme" />
    
    <!-- 非加载状态：显示数据卡片和图表 -->
    <div v-else>
      <!-- 数据卡片区域 -->
      <div class="data-cards">
        <data-card 
          title="当前温度" 
          :value="dashboardData.temperature" 
          :theme="theme"
          type="temperature"
        />
        <data-card 
          title="当前湿度" 
          :value="dashboardData.humidity" 
          :theme="theme"
          type="humidity"
        />
      </div>
      
      <!-- 趋势图表（放在 v-else 区块内，与卡片同级） -->
      <trend-chart 
        :data="dashboardData.trend" 
        :theme="theme"
      />
    </div>
  </div>
</template>src/views/Dashboard.vue -->

<script setup lang="ts">
import { ref, onMounted, provide } from 'vue'
import { fetchDashboardData } from '../api/dashboardApi'
import { DashboardRawData, AppConfig } from '../types'
import FilterPanel from '../components/business/FilterPanel.vue'
import DataCard from '../components/business/DataCard.vue'
import TrendChart from '../components/business/TrendChart.vue'
import UiLoading from '../components/ui/Loading.vue'

// 提供跨层配置（供FilterPanel注入）
provide<AppConfig>('appConfig', {
  version: '1.0.0',
  author: 'Admin'
})

// 状态管理
const theme = ref<'light' | 'dark'>('light')
const loading = ref(true)
const dashboardData = ref<DashboardRawData>({
  temperature: 0,
  humidity: 0,
  trend: []
})
const error = ref<string | null>(null)


// 初始化数据
onMounted(() => {
  handleRangeChange('5h')  // 默认加载近5小时数据
})

// 处理时间范围变更
const handleRangeChange = async (range: string) => {
  loading.value = true
  error.value = null
  try {
    const data = await fetchDashboardData(range)
    dashboardData.value = data
  } catch (err) {
    error.value = err instanceof Error ? err.message : '数据加载失败'
    console.error('数据加载失败：', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
.data-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin: 20px 0;
}
</style>
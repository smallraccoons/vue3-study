<template>
  <ui-card :theme="theme">
    <h3>温度趋势</h3>
    <div ref="chartRef" class="chart-container"></div>
  </ui-card>
</template>

<script setup lang="ts">
import { defineProps, ref, onMounted, onUnmounted, watch } from 'vue'
import UiCard from '../../components/ui/Card.vue'
import * as echarts from 'echarts'
import { TrendDataItem } from '../../types'

// 1. 定义组件接收的参数（Props）
const props = defineProps<{
  data: TrendDataItem[]
  theme: 'light' | 'dark'
}>()

// 2. 定义DOM引用和图表实例
const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 3. 先定义 renderChart 函数（关键修复：确保在 watch 前定义）
const renderChart = () => {
  // 校验图表实例是否存在
  if (!chartInstance) return

  // 设置图表配置项
  chartInstance.setOption({
    backgroundColor: props.theme === 'dark' ? '#222' : '#fff', // 适配主题背景
    title: {
      text: '温度变化趋势',
      left: 'center',
      textStyle: {
        color: props.theme === 'dark' ? '#fff' : '#333'
      }
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: props.theme === 'dark' ? 'rgba(50, 50, 50, 0.8)' : 'rgba(255, 255, 255, 0.8)'
    },
    xAxis: {
      type: 'category',
      data: props.data.map(item => item.time),
      axisLine: {
        lineStyle: {
          color: props.theme === 'dark' ? '#666' : '#ddd'
        }
      },
      axisLabel: {
        color: props.theme === 'dark' ? '#aaa' : '#666'
      }
    },
    yAxis: {
      type: 'value',
      name: '温度 (°C)',
      axisLine: {
        lineStyle: {
          color: props.theme === 'dark' ? '#666' : '#ddd'
        }
      },
      axisLabel: {
        color: props.theme === 'dark' ? '#aaa' : '#666'
      }
    },
    series: [
      {
        data: props.data.map(item => item.value),
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#646cff'
        },
        itemStyle: {
          color: '#646cff'
        }
      }
    ]
  })
}

// 4. 监听数据和主题变化（此时 renderChart 已定义，可正常访问）
watch(
  [() => props.data, () => props.theme],
  () => {
    // 额外判断：确保图表实例已初始化再调用
    if (chartInstance) {
      renderChart()
    }
  },
  { deep: true }
)

// 5. 组件挂载时初始化图表
onMounted(() => {
  // 校验DOM是否存在
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    renderChart() // 初始化后立即渲染
    console.log('[TrendChart] 图表初始化完成')
  }
})

// 6. 组件卸载时销毁图表（避免内存泄漏）
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
    console.log('[TrendChart] 图表已销毁')
  }
})
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 400px; /* 固定图表高度，确保能正常显示 */
  margin-top: 16px;
}
</style>
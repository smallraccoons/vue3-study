<template>
  <ui-card :theme="theme">
    <div class="data-card">
      <h3>{{ title }}</h3>
      <p class="value">{{ formattedValue }}</p>
    </div>
  </ui-card>
</template>

<script setup lang="ts">
import { defineProps, computed, onMounted } from 'vue'
import UiCard from '../../components/ui/Card.vue'
import { formatTemperature, formatHumidity } from '../../utils/format'

// 接收页面组件传递的原始数据（props单向流）
const props = defineProps<{
  title: string
  value: number  // 原始数据（如26.5）
  theme: 'light' | 'dark'
  type: 'temperature' | 'humidity' // 新增类型区分
}>()

// 业务逻辑：格式化数据（仅业务组件处理）
const formattedValue = computed(() => {
  return props.type === 'temperature' 
    ? formatTemperature(props.value)
    : formatHumidity(props.value)
})

// 生命周期：组件挂载后打印日志（业务组件的初始化逻辑）
onMounted(() => {
  console.log(`[DataCard] ${props.title} 组件已挂载`)
})
</script>
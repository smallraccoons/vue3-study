<template>
  <ui-card :theme="theme">
    <h3>数据筛选</h3>
    <select @change="handleRangeChange">
      <option value="5h">近5小时</option>
      <option value="24h">近24小时</option>
    </select>
    <!-- 展示跨层注入的配置 -->
    <p class="config-info">版本：{{ appConfig?.version }}</p>
  </ui-card>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, inject } from 'vue'
import UiCard from '../../components/ui/Card.vue'
import { AppConfig } from '../../types'

// 1. 接收父组件传递的主题（Props）
const props = defineProps<{ theme: 'light' | 'dark' }>()

// 2. 向父组件传递筛选事件（Emits）
const emit = defineEmits<{
  (e: 'change-range', range: string): void
}>()

// 3. 跨层接收Provide数据（深层组件示例）
const appConfig = inject<AppConfig>('appConfig')  // 从页面组件注入

// 处理范围变化事件，添加类型安全
const handleRangeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('change-range', target.value)
}
</script>
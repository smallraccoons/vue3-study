<template>
  <div 
    class="base-card" 
    :style="{ 
      borderColor: theme === 'dark' ? '#666' : '#ddd',
      backgroundColor: theme === 'dark' ? '#222' : '#fff'
    }"
  >
    <slot />  <!-- 纯容器，通过slot接收内容 -->
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

// 仅接收主题配置（纯UI逻辑）
const props = defineProps<{
  theme: 'light' | 'dark'
}>()
</script>
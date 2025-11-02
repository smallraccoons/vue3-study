<template>
  <button 
    class="base-btn" 
    @click="$emit('click')"
    :style="{ backgroundColor: theme === 'dark' ? '#333' : '#fff' }"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

// 仅接收基础UI配置（无业务逻辑）
const props = defineProps<{
  theme: 'light' | 'dark'
}>()

// 仅暴露基础交互事件
const emits = defineEmits<{
  (e: 'click'): void
}>()
</script>
<!-- ui/Empty.vue -->
<template>
  <div class="base-empty" :style="{ color: theme === 'dark' ? '#fff' : '#666' }">
    <slot>暂无数据</slot>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
const props = defineProps<{ theme: 'light' | 'dark' }>()
</script>
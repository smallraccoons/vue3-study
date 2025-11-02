<!-- ui/Loading.vue -->
<template>
  <div class="base-loading" :style="{ color: theme === 'dark' ? '#fff' : '#333' }">
    <span>加载中...</span>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
const props = defineProps<{ theme: 'light' | 'dark' }>()
</script>
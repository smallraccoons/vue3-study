<!-- src/views/Login.vue -->
<template>
  <div class="login-container">
    <h1>用户登录</h1>
    <ui-button 
      theme="light" 
      @click="handleLogin"
    >
      登录（测试用）
    </ui-button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/userStore'
import UiButton from '../components/ui/Button.vue'  // 引入按钮组件

const userStore = useUserStore()
const router = useRouter()

const handleLogin = () => {
  userStore.login('test-token-123')
  router.push('/') 
  console.log('登录后状态：', userStore.isLogin)
}
</script>

<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  margin-top: 50px;
}
</style>
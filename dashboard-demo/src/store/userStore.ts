// store/userStore.ts（全局用户状态）
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  // 状态：存储登录相关数据
  state: () => ({
    token: localStorage.getItem('token') || '',
    isLogin: !!localStorage.getItem('token')  // 基于token存在性初始化
  }),

  // 动作：修改状态的方法（登录/退出）
  actions: {
    // 登录：保存 token 并更新登录状态
    login(token: string) {
      this.token = token
      this.isLogin = true
      localStorage.setItem('token', token) // 持久化到本地
    },
    
    // 退出：清除 token 并更新登录状态
    logout() {
      this.token = ''
      this.isLogin = false
      localStorage.removeItem('token')
    }
  }
})
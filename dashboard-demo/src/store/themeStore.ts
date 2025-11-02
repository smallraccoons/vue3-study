// 示例：stores/themeStore.ts
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    currentTheme: 'light' as 'light' | 'dark'
  }),
  actions: {
    toggleTheme() {
      this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light'
      // 可选：同步到localStorage持久化
      localStorage.setItem('theme', this.currentTheme)
    }
  }
})
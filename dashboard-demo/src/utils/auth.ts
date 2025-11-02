// utils/auth.ts（权限工具）
import { useUserStore } from '../store/userStore'

export const isAuthenticated = () => {
  const userStore = useUserStore()
  return userStore.isLogin && userStore.token !== ''
}
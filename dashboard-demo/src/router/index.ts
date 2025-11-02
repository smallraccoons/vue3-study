import { createRouter, createWebHistory, NavigationGuardNext, RouteLocationNormalized, RouteRecordRaw } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import { isAuthenticated } from '../utils/auth'

// src/router/index.ts
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',  // 新增登录页路径
    name: 'Login',   // 新增路由名称
    component: () => import('../views/Login.vue')
  }
]
// 路由属性有两个属性，一个是历史记录实例，一个是路由规则数组；
export const router = createRouter({ // 核心实例生成器	创建路由实例，整合路由配置、历史记录和匹配逻辑
  history: createWebHistory(), // 管理浏览器历史记录，监听 URL 变化，提供pushState/replaceState能力
  routes // 规则定义	存储路径与组件的映射关系（path→component），包含元信息（meta）
})

// 全局前置守卫：验证权限
router.beforeEach((
    to: RouteLocationNormalized, // 目标路由信息对象
    from: RouteLocationNormalized, // 当前路由信息对象
    next: NavigationGuardNext // 导航守卫回调函数，用于控制路由跳转
  ) => {
  // 判断条件：目标路由需要权限且用户未登录
  if (to.meta.requiresAuth && !isAuthenticated()) {
    // 未登录则跳转登录页
    next({ name: 'Login' })
  } else {
    next()  // 已登录则放行
  }
})
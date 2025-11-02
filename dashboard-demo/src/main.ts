// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'  // 引入路由配置
import { createPinia } from 'pinia'  // 引入Pinia
import './styles/variables.css'  // 引入全局样式

const app = createApp(App)
app.use(router)  // 使用路由
app.use(createPinia())  // 使用Pinia
app.mount('#app')  // 挂载到HTML的#app节点
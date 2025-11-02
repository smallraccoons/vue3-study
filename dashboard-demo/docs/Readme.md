src/
├── views/                  # 页面组件
│   └── Dashboard.vue       # 主页面（新增加载/错误状态处理）
├── components/
│   ├── business/           # 业务组件（新增筛选器组件）
│   │   ├── DataCard.vue    # 数据卡片
│   │   ├── TrendChart.vue  # 趋势图（新增卸载清理逻辑）
│   │   └── FilterPanel.vue # 筛选器（跨层通信示例）
│   └── ui/                 # 基础组件（新增加载/空状态组件）
│       ├── Button.vue      # 按钮
│       ├── Card.vue        # 卡片容器
│       ├── Loading.vue     # 加载提示（纯UI）
│       └── Empty.vue       # 空状态提示（纯UI）
├── api/                    # 接口层（新增错误处理）
│   └── dashboardApi.ts     
├── store/                  
│   ├── appStore.ts         # 主题状态
│   └── userStore.ts        # 新增用户状态（路由守卫依赖）
├── utils/                  
│   ├── format.ts           # 格式化工具
│   └── auth.ts             # 新增权限工具（路由守卫依赖）
├── router/                 # 路由（新增路由守卫）
│   └── index.ts
├── types/                  # 新增：TypeScript类型定义
│   └── index.ts            # 统一数据接口定义
├── styles/                 # 新增：全局样式（主题变量）
│   └── variables.css       # CSS主题变量
└── main.ts                 # 入口（引入全局样式）
# 仪表盘API接口文档

## 概述

本文档描述了仪表盘应用中使用的API接口，包括接口定义、参数说明、返回值结构以及错误处理机制。

## API接口列表

### 1. 获取仪表盘数据

#### 接口说明

获取仪表盘展示所需的数据，包括温度、湿度和趋势数据。

#### 函数签名

```typescript
fetchDashboardData(range?: string): Promise<DashboardRawData>
```

#### 参数说明

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|-------|------|------|-------|------|
| range | string | 否 | '5h' | 时间范围，可选值：'5h'（5小时）、'24h'（24小时） |

#### 返回值

返回Promise对象，解析为DashboardRawData类型：

```typescript
interface DashboardRawData {
  temperature: number; // 温度值
  humidity: number; // 湿度值
  trend: TrendDataItem[]; // 趋势数据数组
}

interface TrendDataItem {
  time: string; // 时间点
  value: number; // 对应值
}
```

#### 错误处理

| 错误类型 | 错误消息 | 说明 |
|---------|---------|------|
| 参数错误 | 无效的时间范围参数，支持的值: 5h, 24h | 当传入的range参数不在允许的值范围内时抛出 |
| 网络错误 | 由axios统一处理和抛出 | 当API请求失败时抛出 |

## API调用示例

### 基本调用

```typescript
import { fetchDashboardData } from '../api/dashboardApi'

// 使用默认参数（5小时范围）
try {
  const data = await fetchDashboardData()
  console.log('仪表盘数据:', data)
} catch (error) {
  console.error('获取数据失败:', error)
}

// 指定24小时范围
try {
  const data = await fetchDashboardData('24h')
  console.log('仪表盘数据(24h):', data)
} catch (error) {
  console.error('获取数据失败:', error)
}
```

### 使用统一API对象调用

```typescript
import { dashboardApi } from '../api/dashboardApi'

try {
  const data = await dashboardApi.fetchDashboardData()
  console.log('仪表盘数据:', data)
} catch (error) {
  console.error('获取数据失败:', error)
}
```

## 注意事项

1. 当前实现为模拟数据，在生产环境中应取消注释真实API调用代码。
2. API客户端已配置全局请求/响应拦截器，可用于统一处理认证、日志记录等。
3. 所有API调用均包含完善的错误处理机制，建议在调用处添加try-catch捕获潜在错误。

## 相关文件

- `src/api/dashboardApi.ts` - API实现文件
- `src/types/index.ts` - 数据类型定义
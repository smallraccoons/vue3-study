import axios from 'axios'
import { DashboardRawData } from '../types'

// 创建axios实例，配置基础URL和超时时间
const apiClient = axios.create({
  baseURL: '/api', // 根据实际环境配置
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 可以在这里添加认证token等
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // 统一错误处理
    console.error('API请求错误:', error)
    return Promise.reject(error)
  }
)

/**
 * 获取仪表盘数据
 * @param range 时间范围，支持'5h'或'24h'
 * @returns Promise<DashboardRawData>
 */
export const fetchDashboardData = async (range: string = '5h'): Promise<DashboardRawData> => {
  try {
    // 验证参数
    if (!['5h', '24h'].includes(range)) {
      throw new Error('无效的时间范围参数，支持的值: 5h, 24h')
    }

    // 生产环境应该使用以下真实API调用
    // return await apiClient.get('/dashboard/data', { params: { range } })
    
    // 开发环境模拟数据
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // 模拟不同范围的数据
    const mockData: DashboardRawData = {
      temperature: range === '5h' ? 26.5 : 24.0,
      humidity: range === '5h' ? 45 : 50,
      trend: range === '5h' 
        ? [
            { time: '00:00', value: 22 }, 
            { time: '04:00', value: 23 }, 
            { time: '08:00', value: 25 }, 
            { time: '12:00', value: 26.5 }, 
            { time: '16:00', value: 26 }
          ]
        : Array.from({ length: 6 }, (_, i) => ({ 
            time: `${i*4}:00`, 
            value: 22 + i * 0.5 
          }))
    }
    return mockData
  } catch (error) {
    console.error('获取仪表盘数据失败:', error)
    throw error
  }
}

/**
 * 导出所有API方法，便于统一管理和使用
 */
export const dashboardApi = {
  fetchDashboardData
}
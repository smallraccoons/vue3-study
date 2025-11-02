// 全局数据接口定义（所有组件共享类型）
export interface TrendDataItem {
  time: string;
  value: number;
}

export interface DashboardRawData {
  temperature: number;
  humidity: number;
  trend: TrendDataItem[];
}

export interface AppConfig {
  version: string;
  author: string;
}
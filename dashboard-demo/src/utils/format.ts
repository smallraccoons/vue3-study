// src/utils/format.ts
/**
 * 格式化温度/湿度数据
 * @param value 原始数值
 * @returns 带单位的字符串
 */
export const formatTemperature = (value: number): string => {
  return `${value.toFixed(1)} °C`
}

// 扩展湿度格式化（可选）
export const formatHumidity = (value: number): string => {
  return `${value} %`
}
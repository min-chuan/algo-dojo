/**
 * 排序算法比较函数类型
 */
export type CompareFunction<T> = (a: T, b: T) => number;

/**
 * 排序算法接口
 */
export interface SortingAlgorithm<T> {
  /**
   * 对数组进行排序
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的新数组
   */
  sort(array: T[], compareFn?: CompareFunction<T>): T[];

  /**
   * 对数组进行原地排序
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的原数组
   */
  sortInPlace(array: T[], compareFn?: CompareFunction<T>): T[];
}

/**
 * 排序算法性能指标
 */
export interface SortingMetrics {
  comparisons: number; // 比较次数
  swaps: number; // 交换次数
  time: number; // 执行时间（毫秒）
  memory: number; // 内存使用（字节）
}

/**
 * 排序算法配置
 */
export interface SortingConfig {
  inPlace?: boolean; // 是否原地排序
  stable?: boolean; // 是否稳定排序
  adaptive?: boolean; // 是否自适应
}

/**
 * 默认比较函数
 */
export const defaultCompare: CompareFunction<any> = (a, b) => {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
};

/**
 * 反转比较函数
 */
export const reverseCompare: CompareFunction<any> = (a, b) => {
  if (a < b) return 1;
  if (a > b) return -1;
  return 0;
};

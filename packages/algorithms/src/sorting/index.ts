import { QuickSort } from './quick-sort';
import { CompareFunction, defaultCompare } from './types';

export * from './types';
export * from './quick-sort';

/**
 * 排序算法工厂函数
 */
export const SortingAlgorithms = {
  /**
   * 创建快速排序实例
   * @template T 数组元素类型
   * @returns 快速排序实例
   */
  quickSort<T>(): QuickSort<T> {
    return new QuickSort<T>();
  },

  /**
   * 快速排序函数（简化版）
   * @template T 数组元素类型
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的新数组
   */
  quickSortArray<T>(array: T[], compareFn: CompareFunction<T> = defaultCompare): T[] {
    const sorter = new QuickSort<T>();
    return sorter.sort(array, compareFn);
  },
};

/**
 * 排序工具函数
 */
export const SortingUtils = {
  /**
   * 判断数组是否已排序
   * @template T 数组元素类型
   * @param array 要检查的数组
   * @param compareFn 比较函数（可选）
   * @returns 是否已排序
   */
  isSorted<T>(array: T[], compareFn: CompareFunction<T> = defaultCompare): boolean {
    for (let i = 1; i < array.length; i++) {
      if (compareFn(array[i - 1]!, array[i]!) > 0) {
        return false;
      }
    }
    return true;
  },

  /**
   * 生成随机数组
   * @param size 数组大小
   * @param min 最小值（包含）
   * @param max 最大值（包含）
   * @returns 随机数组
   */
  generateRandomArray(size: number, min: number = 0, max: number = 100): number[] {
    const array: number[] = [];
    for (let i = 0; i < size; i++) {
      array.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return array;
  },

  /**
   * 生成已排序数组
   * @param size 数组大小
   * @param start 起始值
   * @param step 步长
   * @returns 已排序数组
   */
  generateSortedArray(size: number, start: number = 0, step: number = 1): number[] {
    const array: number[] = [];
    for (let i = 0; i < size; i++) {
      array.push(start + i * step);
    }
    return array;
  },

  /**
   * 生成逆序数组
   * @param size 数组大小
   * @param start 起始值
   * @param step 步长
   * @returns 逆序数组
   */
  generateReverseArray(size: number, start: number = 0, step: number = 1): number[] {
    const array: number[] = [];
    for (let i = 0; i < size; i++) {
      array.push(start - i * step);
    }
    return array;
  },

  /**
   * 比较两个数组是否相等
   * @template T 数组元素类型
   * @param arr1 第一个数组
   * @param arr2 第二个数组
   * @returns 是否相等
   */
  arraysEqual<T>(arr1: T[], arr2: T[]): boolean {
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  },
};

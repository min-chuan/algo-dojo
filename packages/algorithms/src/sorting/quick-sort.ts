import { CompareFunction, SortingAlgorithm, SortingMetrics, defaultCompare } from './types';

/**
 * 快速排序算法实现
 */
export class QuickSort<T> implements SortingAlgorithm<T> {
  private comparisons = 0;
  private swaps = 0;

  /**
   * 对数组进行排序
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的新数组
   */
  sort(array: T[], compareFn: CompareFunction<T> = defaultCompare): T[] {
    this.resetMetrics();
    const sortedArray = [...array];
    this.quickSort(sortedArray, 0, sortedArray.length - 1, compareFn);
    return sortedArray;
  }

  /**
   * 对数组进行原地排序
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的原数组
   */
  sortInPlace(array: T[], compareFn: CompareFunction<T> = defaultCompare): T[] {
    this.resetMetrics();
    this.quickSort(array, 0, array.length - 1, compareFn);
    return array;
  }

  /**
   * 获取排序性能指标
   * @returns 排序性能指标
   */
  getMetrics(): SortingMetrics {
    return {
      comparisons: this.comparisons,
      swaps: this.swaps,
      time: 0, // 实际使用时需要测量时间
      memory: 0, // 实际使用时需要测量内存
    };
  }

  /**
   * 快速排序递归实现
   * @private
   */
  private quickSort(array: T[], low: number, high: number, compareFn: CompareFunction<T>): void {
    if (low < high) {
      const pivotIndex = this.partition(array, low, high, compareFn);
      this.quickSort(array, low, pivotIndex - 1, compareFn);
      this.quickSort(array, pivotIndex + 1, high, compareFn);
    }
  }

  /**
   * 分区函数
   * @private
   */
  private partition(array: T[], low: number, high: number, compareFn: CompareFunction<T>): number {
    const pivot = array[high]!;
    let i = low - 1;

    for (let j = low; j < high; j++) {
      this.comparisons++;
      if (compareFn(array[j]!, pivot) <= 0) {
        i++;
        this.swap(array, i, j);
      }
    }

    this.swap(array, i + 1, high);
    return i + 1;
  }

  /**
   * 交换数组中的两个元素
   * @private
   */
  private swap(array: T[], i: number, j: number): void {
    if (i !== j) {
      this.swaps++;
      const temp = array[i]!;
      array[i] = array[j]!;
      array[j] = temp;
    }
  }

  /**
   * 重置性能指标
   * @private
   */
  private resetMetrics(): void {
    this.comparisons = 0;
    this.swaps = 0;
  }

  /**
   * 三路快速排序（处理重复元素）
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的新数组
   */
  sortThreeWay(array: T[], compareFn: CompareFunction<T> = defaultCompare): T[] {
    this.resetMetrics();
    const sortedArray = [...array];
    this.quickSortThreeWay(sortedArray, 0, sortedArray.length - 1, compareFn);
    return sortedArray;
  }

  /**
   * 三路快速排序递归实现
   * @private
   */
  private quickSortThreeWay(
    array: T[],
    low: number,
    high: number,
    compareFn: CompareFunction<T>
  ): void {
    if (low >= high) return;

    let lt = low;
    let gt = high;
    const pivot = array[low]!;
    let i = low;

    while (i <= gt) {
      this.comparisons++;
      const cmp = compareFn(array[i]!, pivot);

      if (cmp < 0) {
        this.swap(array, lt++, i++);
      } else if (cmp > 0) {
        this.swap(array, i, gt--);
      } else {
        i++;
      }
    }

    this.quickSortThreeWay(array, low, lt - 1, compareFn);
    this.quickSortThreeWay(array, gt + 1, high, compareFn);
  }

  /**
   * 随机化快速排序（避免最坏情况）
   * @param array 要排序的数组
   * @param compareFn 比较函数（可选）
   * @returns 排序后的新数组
   */
  sortRandomized(array: T[], compareFn: CompareFunction<T> = defaultCompare): T[] {
    this.resetMetrics();
    const sortedArray = [...array];
    this.quickSortRandomized(sortedArray, 0, sortedArray.length - 1, compareFn);
    return sortedArray;
  }

  /**
   * 随机化快速排序递归实现
   * @private
   */
  private quickSortRandomized(
    array: T[],
    low: number,
    high: number,
    compareFn: CompareFunction<T>
  ): void {
    if (low < high) {
      const pivotIndex = this.randomPartition(array, low, high, compareFn);
      this.quickSortRandomized(array, low, pivotIndex - 1, compareFn);
      this.quickSortRandomized(array, pivotIndex + 1, high, compareFn);
    }
  }

  /**
   * 随机分区函数
   * @private
   */
  private randomPartition(
    array: T[],
    low: number,
    high: number,
    compareFn: CompareFunction<T>
  ): number {
    const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;
    this.swap(array, randomIndex, high);
    return this.partition(array, low, high, compareFn);
  }
}

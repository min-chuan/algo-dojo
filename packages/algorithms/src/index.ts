/**
 * @algo-dojo/algorithms - 算法实现库
 *
 * 这个包提供了常用的算法实现，包括排序、搜索、动态规划等。
 * 所有实现都使用TypeScript编写，具有完整的类型定义。
 */

// 排序算法
export * from './sorting';

// 搜索算法（待实现）
// export * from './searching';

// 动态规划（待实现）
// export * from './dynamic-programming';

// 图算法（待实现）
// export * from './graph-algorithms';

// 字符串算法（待实现）
// export * from './string-algorithms';

// 数学算法（待实现）
// export * from './math-algorithms';

/**
 * 算法类型
 */
export type {
  // 排序算法类型
  CompareFunction,
  SortingAlgorithm,
  SortingMetrics,
  SortingConfig,
} from './sorting';

/**
 * 算法类
 */
export {
  // 排序算法
  QuickSort,
  SortingAlgorithms,
  SortingUtils,
} from './sorting';

/**
 * 算法工具函数
 */
export const AlgorithmUtils = {
  /**
   * 测量算法执行时间
   * @param fn 要测量的函数
   * @param args 函数参数
   * @returns 执行时间和结果
   */
  measureTime<T extends (...args: any[]) => any>(
    fn: T,
    ...args: Parameters<T>
  ): { result: ReturnType<T>; time: number } {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    return { result, time: end - start };
  },

  /**
   * 生成算法性能报告
   * @param algorithmName 算法名称
   * @param inputSize 输入大小
   * @param metrics 性能指标
   * @returns 性能报告
   */
  generatePerformanceReport(
    algorithmName: string,
    inputSize: number,
    metrics: { comparisons?: number; swaps?: number; time?: number }
  ): string {
    const report = [
      `算法: ${algorithmName}`,
      `输入大小: ${inputSize}`,
      `比较次数: ${metrics.comparisons ?? 'N/A'}`,
      `交换次数: ${metrics.swaps ?? 'N/A'}`,
      `执行时间: ${metrics.time ? `${metrics.time.toFixed(2)}ms` : 'N/A'}`,
    ];
    return report.join('\n');
  },

  /**
   * 比较两个算法的性能
   * @param algorithm1 第一个算法
   * @param algorithm2 第二个算法
   * @param input 输入数据
   * @param iterations 迭代次数
   * @returns 性能比较结果
   */
  compareAlgorithms<T, R>(
    algorithm1: (input: T) => R,
    algorithm2: (input: T) => R,
    input: T,
    iterations: number = 1
  ): {
    algorithm1: { result: R; time: number };
    algorithm2: { result: R; time: number };
    winner: string;
    improvement: number;
  } {
    let totalTime1 = 0;
    let totalTime2 = 0;
    let result1: R;
    let result2: R;

    for (let i = 0; i < iterations; i++) {
      const { result: r1, time: t1 } = this.measureTime(algorithm1, input);
      const { result: r2, time: t2 } = this.measureTime(algorithm2, input);

      if (i === 0) {
        result1 = r1;
        result2 = r2;
      }

      totalTime1 += t1;
      totalTime2 += t2;
    }

    const avgTime1 = totalTime1 / iterations;
    const avgTime2 = totalTime2 / iterations;

    let winner: string;
    let improvement: number;

    if (avgTime1 < avgTime2) {
      winner = 'algorithm1';
      improvement = ((avgTime2 - avgTime1) / avgTime2) * 100;
    } else {
      winner = 'algorithm2';
      improvement = ((avgTime1 - avgTime2) / avgTime1) * 100;
    }

    return {
      algorithm1: { result: result1!, time: avgTime1 },
      algorithm2: { result: result2!, time: avgTime2 },
      winner,
      improvement,
    };
  },
};

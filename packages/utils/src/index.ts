/**
 * @algo-dojo/utils - 工具函数库
 *
 * 这个包提供了常用的工具函数，包括类型检查、断言、数学函数等。
 * 所有函数都使用TypeScript编写，具有完整的类型定义。
 */

// 类型检查工具
export {
  isUndefined,
  isNull,
  isNil,
  isNumber,
  isInteger,
  isString,
  isBoolean,
  isFunction,
  isObject,
  isArray,
  isDate,
  isRegExp,
  isEmptyObject,
  isEmptyArray,
  isEmptyString,
  isValidNumber,
  isEven,
  isOdd,
  isInRange,
  assert,
} from './type-check';

// 数学工具
export {
  gcd,
  lcm,
  factorial,
  fibonacci,
  isPrime as isPrimeNumber,
  generatePrimes,
  sqrt,
  power,
  logarithm,
  absolute,
  round,
  ceil,
  floor,
  randomInt,
  randomFloat,
  mean,
  median,
  mode,
  standardDeviation,
  MathConstants,
} from './math';

// 字符串工具（待实现）
// export * from './string';

// 数组工具（待实现）
// export * from './array';

// 对象工具（待实现）
// export * from './object';

// 函数工具（待实现）
// export * from './function';

// 时间工具（待实现）
// export * from './time';

/**
 * 工具函数集合
 */
export const Utils = {
  /**
   * 延迟执行
   * @param ms 延迟时间（毫秒）
   * @returns Promise
   */
  delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * 生成唯一ID
   * @param prefix ID前缀
   * @returns 唯一ID
   */
  generateId(prefix: string = ''): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2);
    return `${prefix}${timestamp}${random}`;
  },

  /**
   * 深度克隆对象
   * @param obj 要克隆的对象
   * @returns 克隆后的对象
   */
  deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }

    if (obj instanceof Date) {
      return new Date(obj.getTime()) as T;
    }

    if (obj instanceof Array) {
      return obj.map(item => this.deepClone(item)) as T;
    }

    if (typeof obj === 'object') {
      const cloned: any = {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          cloned[key] = this.deepClone((obj as any)[key]);
        }
      }
      return cloned;
    }

    return obj;
  },

  /**
   * 合并多个对象
   * @param objects 要合并的对象
   * @returns 合并后的对象
   */
  mergeObjects<T extends object>(...objects: T[]): T {
    const result: any = {};

    for (const obj of objects) {
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            result[key] = this.mergeObjects(result[key] || {}, obj[key]);
          } else {
            result[key] = obj[key];
          }
        }
      }
    }

    return result;
  },

  /**
   * 防抖函数
   * @param fn 要防抖的函数
   * @param delay 延迟时间（毫秒）
   * @returns 防抖后的函数
   */
  debounce<T extends (...args: any[]) => any>(
    fn: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout | null = null;

    return (...args: Parameters<T>) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      timeoutId = setTimeout(() => {
        fn(...args);
        timeoutId = null;
      }, delay);
    };
  },

  /**
   * 节流函数
   * @param fn 要节流的函数
   * @param limit 时间限制（毫秒）
   * @returns 节流后的函数
   */
  throttle<T extends (...args: any[]) => any>(
    fn: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean = false;

    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => {
          inThrottle = false;
        }, limit);
      }
    };
  },

  /**
   * 记忆化函数
   * @param fn 要记忆化的函数
   * @returns 记忆化后的函数
   */
  memoize<T extends (...args: any[]) => any>(fn: T): T {
    const cache = new Map<string, ReturnType<T>>();

    return ((...args: Parameters<T>): ReturnType<T> => {
      const key = JSON.stringify(args);

      if (cache.has(key)) {
        return cache.get(key)!;
      }

      const result = fn(...args);
      cache.set(key, result);
      return result;
    }) as T;
  },

  /**
   * 管道函数
   * @param functions 要组合的函数
   * @returns 组合后的函数
   */
  pipe<T>(...functions: Array<(arg: any) => any>): (arg: T) => any {
    return (arg: T) => {
      return functions.reduce((acc, fn) => fn(acc), arg);
    };
  },

  /**
   * 组合函数
   * @param functions 要组合的函数
   * @returns 组合后的函数
   */
  compose<T>(...functions: Array<(arg: any) => any>): (arg: T) => any {
    return (arg: T) => {
      return functions.reduceRight((acc, fn) => fn(acc), arg);
    };
  },
};

/**
 * 类型检查工具函数
 */

/**
 * 检查值是否为 undefined
 */
export function isUndefined(value: any): value is undefined {
  return value === undefined;
}

/**
 * 检查值是否为 null
 */
export function isNull(value: any): value is null {
  return value === null;
}

/**
 * 检查值是否为 null 或 undefined
 */
export function isNil(value: any): value is null | undefined {
  return value == null;
}

/**
 * 检查值是否为数字
 */
export function isNumber(value: any): value is number {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * 检查值是否为整数
 */
export function isInteger(value: any): value is number {
  return isNumber(value) && Number.isInteger(value);
}

/**
 * 检查值是否为字符串
 */
export function isString(value: any): value is string {
  return typeof value === 'string';
}

/**
 * 检查值是否为布尔值
 */
export function isBoolean(value: any): value is boolean {
  return typeof value === 'boolean';
}

/**
 * 检查值是否为函数
 */
export function isFunction(value: any): value is Function {
  return typeof value === 'function';
}

/**
 * 检查值是否为对象（不包括 null 和数组）
 */
export function isObject(value: any): value is object {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * 检查值是否为数组
 */
export function isArray(value: any): value is any[] {
  return Array.isArray(value);
}

/**
 * 检查值是否为日期对象
 */
export function isDate(value: any): value is Date {
  return value instanceof Date;
}

/**
 * 检查值是否为正则表达式
 */
export function isRegExp(value: any): value is RegExp {
  return value instanceof RegExp;
}

/**
 * 检查值是否为空对象
 */
export function isEmptyObject(value: any): boolean {
  return isObject(value) && Object.keys(value).length === 0;
}

/**
 * 检查值是否为空数组
 */
export function isEmptyArray(value: any): boolean {
  return isArray(value) && value.length === 0;
}

/**
 * 检查值是否为空字符串
 */
export function isEmptyString(value: any): boolean {
  return isString(value) && value.trim().length === 0;
}

/**
 * 检查值是否为有效数字（非NaN，有限）
 */
export function isValidNumber(value: any): value is number {
  return isNumber(value) && isFinite(value);
}

/**
 * 检查值是否为质数
 */
export function isPrime(value: number): boolean {
  if (!isInteger(value) || value <= 1) return false;
  if (value <= 3) return true;
  if (value % 2 === 0 || value % 3 === 0) return false;

  for (let i = 5; i * i <= value; i += 6) {
    if (value % i === 0 || value % (i + 2) === 0) return false;
  }

  return true;
}

/**
 * 检查值是否为偶数
 */
export function isEven(value: number): boolean {
  return isInteger(value) && value % 2 === 0;
}

/**
 * 检查值是否为奇数
 */
export function isOdd(value: number): boolean {
  return isInteger(value) && value % 2 !== 0;
}

/**
 * 检查值是否在指定范围内
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return isNumber(value) && value >= min && value <= max;
}

/**
 * 类型断言工具
 */
export const assert = {
  /**
   * 断言值不为 null 或 undefined
   */
  notNil<T>(value: T, message?: string): asserts value is NonNullable<T> {
    if (isNil(value)) {
      throw new Error(message || `Expected value to be non-null, but got ${value}`);
    }
  },

  /**
   * 断言值为数字
   */
  number(value: any, message?: string): asserts value is number {
    if (!isNumber(value)) {
      throw new Error(message || `Expected number, but got ${typeof value}`);
    }
  },

  /**
   * 断言值为字符串
   */
  string(value: any, message?: string): asserts value is string {
    if (!isString(value)) {
      throw new Error(message || `Expected string, but got ${typeof value}`);
    }
  },

  /**
   * 断言值为布尔值
   */
  boolean(value: any, message?: string): asserts value is boolean {
    if (!isBoolean(value)) {
      throw new Error(message || `Expected boolean, but got ${typeof value}`);
    }
  },

  /**
   * 断言值为数组
   */
  array(value: any, message?: string): asserts value is any[] {
    if (!isArray(value)) {
      throw new Error(message || `Expected array, but got ${typeof value}`);
    }
  },

  /**
   * 断言值为对象
   */
  object(value: any, message?: string): asserts value is object {
    if (!isObject(value)) {
      throw new Error(message || `Expected object, but got ${typeof value}`);
    }
  },

  /**
   * 断言值为函数
   */
  function(value: any, message?: string): asserts value is Function {
    if (!isFunction(value)) {
      throw new Error(message || `Expected function, but got ${typeof value}`);
    }
  },

  /**
   * 断言值在指定范围内
   */
  inRange(value: number, min: number, max: number, message?: string): void {
    if (!isInRange(value, min, max)) {
      throw new Error(message || `Expected value between ${min} and ${max}, but got ${value}`);
    }
  },

  /**
   * 断言值为真值
   */
  truthy(value: any, message?: string): void {
    if (!value) {
      throw new Error(message || `Expected truthy value, but got ${value}`);
    }
  },

  /**
   * 断言值为假值
   */
  falsy(value: any, message?: string): void {
    if (value) {
      throw new Error(message || `Expected falsy value, but got ${value}`);
    }
  },
};

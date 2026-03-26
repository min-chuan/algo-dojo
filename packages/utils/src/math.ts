/**
 * 数学工具函数
 */

import { isNumber, isValidNumber, isInteger } from './type-check';

/**
 * 计算两个数的最大公约数（GCD）
 */
export function gcd(a: number, b: number): number {
  if (!isInteger(a) || !isInteger(b)) {
    throw new Error('GCD requires integer inputs');
  }

  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}

/**
 * 计算两个数的最小公倍数（LCM）
 */
export function lcm(a: number, b: number): number {
  if (!isInteger(a) || !isInteger(b)) {
    throw new Error('LCM requires integer inputs');
  }

  return Math.abs(a * b) / gcd(a, b);
}

/**
 * 计算阶乘
 */
export function factorial(n: number): number {
  if (!isInteger(n) || n < 0) {
    throw new Error('Factorial requires non-negative integer');
  }

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * 计算斐波那契数列的第n项
 */
export function fibonacci(n: number): number {
  if (!isInteger(n) || n < 0) {
    throw new Error('Fibonacci requires non-negative integer');
  }

  if (n <= 1) return n;

  let a = 0;
  let b = 1;

  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }

  return b;
}

/**
 * 判断一个数是否为质数
 */
export function isPrime(n: number): boolean {
  if (!isInteger(n) || n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }

  return true;
}

/**
 * 生成指定范围内的质数数组
 */
export function generatePrimes(limit: number): number[] {
  if (!isInteger(limit) || limit < 2) {
    return [];
  }

  const primes: number[] = [];
  const isPrimeArray = new Array(limit + 1).fill(true);
  isPrimeArray[0] = isPrimeArray[1] = false;

  for (let i = 2; i * i <= limit; i++) {
    if (isPrimeArray[i]) {
      for (let j = i * i; j <= limit; j += i) {
        isPrimeArray[j] = false;
      }
    }
  }

  for (let i = 2; i <= limit; i++) {
    if (isPrimeArray[i]) {
      primes.push(i);
    }
  }

  return primes;
}

/**
 * 计算数字的平方根（使用牛顿法）
 */
export function sqrt(n: number, precision: number = 1e-10): number {
  if (!isValidNumber(n) || n < 0) {
    throw new Error('Square root requires non-negative number');
  }

  if (n === 0) return 0;

  let x = n;
  let prev = 0;

  while (Math.abs(x - prev) > precision) {
    prev = x;
    x = (x + n / x) / 2;
  }

  return x;
}

/**
 * 计算幂运算
 */
export function power(base: number, exponent: number): number {
  if (!isValidNumber(base) || !isValidNumber(exponent)) {
    throw new Error('Power requires valid numbers');
  }

  return Math.pow(base, exponent);
}

/**
 * 计算对数
 */
export function logarithm(value: number, base: number = Math.E): number {
  if (!isValidNumber(value) || value <= 0) {
    throw new Error('Logarithm requires positive number');
  }

  if (!isValidNumber(base) || base <= 0 || base === 1) {
    throw new Error('Logarithm base must be positive and not equal to 1');
  }

  return Math.log(value) / Math.log(base);
}

/**
 * 计算绝对值
 */
export function absolute(value: number): number {
  if (!isNumber(value)) {
    throw new Error('Absolute requires a number');
  }

  return Math.abs(value);
}

/**
 * 四舍五入到指定小数位
 */
export function round(value: number, decimals: number = 0): number {
  if (!isNumber(value) || !isInteger(decimals)) {
    throw new Error('Invalid input for round function');
  }

  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * 向上取整到指定小数位
 */
export function ceil(value: number, decimals: number = 0): number {
  if (!isNumber(value) || !isInteger(decimals)) {
    throw new Error('Invalid input for ceil function');
  }

  const factor = Math.pow(10, decimals);
  return Math.ceil(value * factor) / factor;
}

/**
 * 向下取整到指定小数位
 */
export function floor(value: number, decimals: number = 0): number {
  if (!isNumber(value) || !isInteger(decimals)) {
    throw new Error('Invalid input for floor function');
  }

  const factor = Math.pow(10, decimals);
  return Math.floor(value * factor) / factor;
}

/**
 * 生成随机整数
 */
export function randomInt(min: number, max: number): number {
  if (!isInteger(min) || !isInteger(max) || min > max) {
    throw new Error('Invalid range for randomInt');
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 生成随机浮点数
 */
export function randomFloat(min: number, max: number): number {
  if (!isNumber(min) || !isNumber(max) || min > max) {
    throw new Error('Invalid range for randomFloat');
  }

  return Math.random() * (max - min) + min;
}

/**
 * 计算平均值
 */
export function mean(numbers: number[]): number {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Mean requires non-empty array');
  }

  const sum = numbers.reduce((acc, num) => {
    if (!isNumber(num)) {
      throw new Error('Array must contain only numbers');
    }
    return acc + num;
  }, 0);

  return sum / numbers.length;
}

/**
 * 计算中位数
 */
export function median(numbers: number[]): number {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Median requires non-empty array');
  }

  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    // 对于偶数长度的数组，middle-1 和 middle 都是有效的索引
    const lower = sorted[middle - 1]!; // 使用非空断言，因为 middle-1 >= 0
    const upper = sorted[middle]!; // 使用非空断言，因为 middle < sorted.length
    return (lower + upper) / 2;
  } else {
    return sorted[middle]!; // 使用非空断言，因为 middle < sorted.length
  }
}

/**
 * 计算众数
 */
export function mode(numbers: number[]): number[] {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error('Mode requires non-empty array');
  }

  const frequency = new Map<number, number>();
  let maxFreq = 0;

  for (const num of numbers) {
    if (!isNumber(num)) {
      throw new Error('Array must contain only numbers');
    }

    const currentFreq = frequency.get(num) || 0;
    const newFreq = currentFreq + 1;
    frequency.set(num, newFreq);
    maxFreq = Math.max(maxFreq, newFreq);
  }

  const modes: number[] = [];
  for (const [num, freq] of frequency) {
    if (freq === maxFreq) {
      modes.push(num);
    }
  }

  return modes;
}

/**
 * 计算标准差
 */
export function standardDeviation(numbers: number[], isSample: boolean = false): number {
  if (!Array.isArray(numbers) || numbers.length < 2) {
    throw new Error('Standard deviation requires array with at least 2 elements');
  }

  const avg = mean(numbers);
  const variance =
    numbers.reduce((acc, num) => {
      if (!isNumber(num)) {
        throw new Error('Array must contain only numbers');
      }
      return acc + Math.pow(num - avg, 2);
    }, 0) /
    (numbers.length - (isSample ? 1 : 0));

  return Math.sqrt(variance);
}

/**
 * 数学常量
 */
export const MathConstants = {
  PI: Math.PI,
  E: Math.E,
  LN2: Math.LN2,
  LN10: Math.LN10,
  LOG2E: Math.LOG2E,
  LOG10E: Math.LOG10E,
  SQRT2: Math.SQRT2,
  SQRT1_2: Math.SQRT1_2,
  PHI: 1.618033988749895, // 黄金比例
};

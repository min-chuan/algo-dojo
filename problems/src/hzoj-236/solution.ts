/**
 * #236. 递归实现组合型枚举
 * 难度：校招
 *
 * 题目描述：
 * 从1-n这n个整数中随机选取m个，每种方案里的数从小到大排列，按字典序输出所有可能的选择方案。
 *
 * 输入: 输入两个整数n,m。(1 ≤ m ≤ n ≤ 10)
 * 输出: 每行一组方案，每组方案中两个数之间用空格分隔。注意每行最后一个数后没有空格。
 *
 * 示例：
 * 样例输入1：3 2
 * 样例输出1：
 * 1 2
 * 1 3
 * 2 3
 * 样例输入2：5 3
 * 样例输出2：
 * 1 2 3
 * 1 2 4
 * 1 2 5
 * 1 3 4
 * 1 3 5
 * 1 4 5
 * 2 3 4
 * 2 3 5
 * 2 4 5
 * 3 4 5
 */
/* 
问题1：如何保证字典序？
回答1：取数的时候要保证比前一个大

问题2：如何输出？
回答2：取数后满足条件立刻输出

函数定义：
f(i, min, max, m) 表示取第i个数且以此为开头的所有排列(min,max分别表示第i个数的最小值与最大值,m表示能取多少个)

结束条件：
if(i > m || min > max) return;

递推关系：
f(i, min, max, m) = 集合 {
  第i个数取min,以min开头 + f(i+1, min + 1, max, m)的所有排列
  第i个数取min+1,以min+1开头 + f(i+1, min + 1, max, m)的所有排列
  ...
}
*/
const resolve1 = (
  i: number,
  min: number,
  max: number,
  m: number,
  select: number[],
  result: string[]
) => {
  if (i > m || min > max) return;

  for (let k = min; k <= max - m + i; k++) {
    select.push(k);
    if (select.length === m) {
      result.push(select.join(" "));
    }
    resolve1(i + 1, k + 1, max, m, select, result);
    select.pop();
  }
};
export const fn1 = (n: number, m: number) => {
  const result: string[] = [];
  resolve1(1, 1, n, m, [], result);
  return result;
};

/* 
函数定义：
f(i, j, n)表示第i个位置取值并以此打头的所有排列(j和n分别表示第i个位置可以取的最小值和最大值)

结束条件：
if(i === m) return; // 要取数m个，所以i的最大位置是m-1 
*/

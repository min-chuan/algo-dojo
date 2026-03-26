/**
 * #235. 递归实现指数型枚举
 * 难度：校招
 *
 * 题目描述：
 * 从1-n这n个整数中随机选取任意多个，每种方案里的数从小到大排列，按字典序输出所有可能的选择方案。
 *
 * 输入: 输入一个整数 n (1 ≤ n ≤ 10)
 * 输出: 每行一组方案，每组方案中两个数之间用空格分隔。注意每行最后一个数后没有空格。
 *
 * 示例：
 * 样例输入1：3
 * 样例输出1：
 * 1
 * 1 2
 * 1 2 3
 * 1 3
 * 2
 * 2 3
 * 3
 * 样例输入2：4
 * 样例输出2：
 * 1
 * 1 2
 * 1 2 3
 * 1 2 3 4
 * 1 2 4
 * 1 3
 * 1 3 4
 * 1 4
 * 2
 * 2 3
 * 2 3 4
 * 2 4
 * 3
 * 3 4
 * 4
 */
/* 
问题1：如何确保字典序？
回答1：每次只取比前一个位置的值大的数(需要j和n确定当前位置取值的最小值和最大值)

问题2：如何输出？
回答2：每次取数的时候都要输出(前序遍历)

函数定义：
f(i,j,n) 表示以第i个位置的值起始能够得到的所有排列(j表示第i个位置最小值，n表示第i个位置的最大值)

结束条件：
j > n 返回

递推关系：
f(i,j,n) = 集合 {
  第i位取j, 输出j开头 + f(i+1, j+1, n)所有排列
  第i位取(j+1), 输出j开头 + f(i+1, j+2, n)所有排列
  ...
  第i位取n, 输出n开头 + f(i+1, n+1, n)所有排列
}
*/

const resolve1 = (i: number, j: number, n: number, select: number[], result: string[]): void => {
  if (j > n) {
    return;
  }
  for (let num = j; num <= n; num++) {
    select[i] = num; // 第i个位置取值
    result.push(select.slice(0, i + 1).join(' '));
    resolve1(i + 1, num + 1, n, select, result);
  }
};

export const fn1 = (n: number) => {
  const result: string[] = [];
  resolve1(0, 1, n, [], result);
  return result;
};

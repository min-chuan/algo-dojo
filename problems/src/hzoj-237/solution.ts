/**
 * #237. 递归实现排列型枚举
 * 难度：校招
 *
 * 题目描述：
 * 从 1 到 n 这 n 个整数排成一排并打乱次序，按字典序输出所有可能的选择方案。
 *
 * 输入: 输入一个整数 n (1 <= n <= 8)
 * 输出: 每行一组方案，每组方案中两个数之间用空格分隔。注意每行最后一个数后没有空格。
 *
 * 示例：
 * 样例输入：3
 * 样例输出：
 * 1 2 3
 * 1 3 2
 * 2 1 3
 * 2 3 1
 * 3 1 2
 * 3 2 1
 */

/* 
问题1：如何保持字典序？
回答1：依次从小到大取数

为题2：如何确保取出的数不重复？
回答2：定义一个访问数组判断剩余可取数字的数组 visit

问题3：什么时候输出？
回答3：取出数量为n的时候

定义函数：
f(i, len, visit) 表示以i开头长度为len的所有排列

结束条件：
if(len < 1) return

递推逻辑：
f(i, len) = 集合{
  f(visit[0], len - 1, visit),
  f(visit[1], len - 2, visit),
  ....
}
*/

const resolve1 = (len: number, visit: boolean[], select: number[], result: string[]) => {
  if (len < 1) return;
  for (let k = 0; k < visit.length; k++) {
    if (visit[k]) continue;
    const num = k + 1; // 当前所取的数
    visit[k] = true;
    select.push(num);
    if (len === 1) {
      result.push(select.join(' '));
    }
    resolve1(len - 1, visit, select, result);
    visit[k] = false;
    select.pop();
  }
};

export const fn1 = (n: number) => {
  const result: string[] = [];
  // visit[i]表示 i+1 这个数是否被访问
  const visit: boolean[] = new Array(n).fill(false);
  resolve1(n, visit, [], result);
  return result;
};

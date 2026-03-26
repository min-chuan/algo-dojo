/**
 * #186. 弹簧板
 * 难度：应试
 *
 * 题目描述：
 * 有一个小球掉落在一串连续的弹簧板上，小球落到某一个弹簧板后，会被弹到某一个地点，直到小球被弹到弹簧板以外的地方。
 * 假设有 n 个连续的弹簧板，每个弹簧板占一个单位距离，a[i] 代表第 i 个弹簧板会把小球向前弹 a[i] 个距离。比如位置 1 的弹簧能让小球前进 2 个距离到达位置 3。
 * 如果小球落到某个弹簧板后，经过一系列弹跳会被弹出弹簧板，那么小球就能从这个弹簧板弹出来。
 * 现在小球掉到了 1 号弹簧板上面，那么这个小球会被弹起多少次，才会弹出弹簧板。1 号弹簧板也算一次。
 *
 * 输入：
 * 第一个行输入一个 n 代表一共有 n (1 ≤ n ≤ 100000) 个弹簧板。
 * 第二行输入 n 个数字，中间用空格分开。第 i 个数字 a[i] (0 < a[i] ≤ 30) 代表第 i 个弹簧板可以让小球移动的距离。
 *
 * 输出：
 * 输出一个整数，表示小球被弹起的次数。
 *
 * 示例：
 * 样例输入1：5
 *           2 2 3 1 2
 * 样例输出1：2
 * 样例输入2：5
 *           1 2 3 1 2
 * 样例输出2：4
 */

// f(n)表示第n次小球是否能落在弹簧上，是+1，不是输出
// result = f(1)+f(2)+...+f(n) 直到f(n) = 0
const resolve1 = (num: number, list: number[], index: number, count: number) => {
  // 跳出边界
  if (index > num - 1) {
    return count;
  }
  return resolve1(num, list, index + list[index]!, count + 1);
};

export function fn1(num: number, list: number[]) {
  return resolve1(num, list, 0, 0);
}

// f(i)表示小球从i位置开始到被弹出的弹起次数
// f(i) = f(i + a[i]) + 1
const resolve2 = (num: number, list: number[], index: number): number => {
  if (index >= num) {
    return 0;
  }
  return resolve2(num, list, index + list[index]!) + 1;
};

export function fn2(num: number, list: number[]) {
  return resolve2(num, list, 0);
}

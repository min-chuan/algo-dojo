/**
 * #184. 路飞吃桃
 * 难度：应试
 *
 * 题目描述：
 * 路飞买了一堆桃子不知道个数，第一天吃了一半的桃子，还不过瘾，又多吃了一个。以后他每天吃剩下的桃子的一半还多一个，到 n 天只剩下一个桃子了。
 * 路飞想知道一开始买了多少桃子。
 *
 * 输入: 输入一个整数 n (2 <= n <= 30)
 * 输出: 输出买的桃子的数量。
 *
 * 示例：
 * 样例输入1：2
 * 样例输出1：4
 * 样例输入2：3
 * 样例输出2：10
 */

// f(n)表示能吃n天还剩1个的桃子数量
// f(n) = (f(n - 1) + 1) * 2
export const fn1 = (n: number): number => {
  if (n === 1) {
    return 1;
  }
  return (fn1(n - 1) + 1) * 2;
};

/* 
#include <iostream>
#include <queue>
#include <stack>
#include <algorithm>
#include <string>
#include <map>
#include <set>
#include <vector>
using namespace std;

int fn1(int n) {
    if (n == 1) {
        return 1;
    }
    return (fn1(n - 1) + 1) * 2;
}

int main(){
  int n;
  cin >> n;
  cout << fn1(n) << endl;
  return 0;
}
*/

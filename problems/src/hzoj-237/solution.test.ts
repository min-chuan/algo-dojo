import { describe, it, expect } from "vitest";
import { fn1 } from "./solution";

describe("递归实现排列型枚举", () => {
  describe("fn1", () => {
    it("n=3: 样例输入", () => {
      expect(fn1(3)).toEqual(["1 2 3", "1 3 2", "2 1 3", "2 3 1", "3 1 2", "3 2 1"]);
    });

    it("n=1: 只有一个元素", () => {
      expect(fn1(1)).toEqual(["1"]);
    });

    it("n=2: 两个元素的所有排列", () => {
      expect(fn1(2)).toEqual(["1 2", "2 1"]);
    });

    it("n=4: 四个元素的所有排列", () => {
      const result = fn1(4);
      expect(result.length).toBe(24); // 4! = 24
      expect(result[0]).toBe("1 2 3 4");
      expect(result[result.length - 1]).toBe("4 3 2 1");

      // 验证所有排列都是唯一的
      const uniqueResults = new Set(result);
      expect(uniqueResults.size).toBe(24);

      // 验证字典序：前几个排列
      expect(result.slice(0, 6)).toEqual([
        "1 2 3 4",
        "1 2 4 3",
        "1 3 2 4",
        "1 3 4 2",
        "1 4 2 3",
        "1 4 3 2",
      ]);
    });

    it("n=5: 五个元素的所有排列", () => {
      const result = fn1(5);
      expect(result.length).toBe(120); // 5! = 120
      expect(result[0]).toBe("1 2 3 4 5");
      expect(result[result.length - 1]).toBe("5 4 3 2 1");

      // 验证所有排列都是唯一的
      const uniqueResults = new Set(result);
      expect(uniqueResults.size).toBe(120);

      // 验证每个排列包含所有数字 1-5
      for (const perm of result) {
        const numbers = perm.split(" ").map(Number);
        expect(numbers.sort()).toEqual([1, 2, 3, 4, 5]);
      }
    });

    it("n=6: 六个元素的所有排列", () => {
      const result = fn1(6);
      expect(result.length).toBe(720); // 6! = 720
      expect(result[0]).toBe("1 2 3 4 5 6");
      expect(result[result.length - 1]).toBe("6 5 4 3 2 1");
    });

    it("n=7: 七个元素的所有排列", () => {
      const result = fn1(7);
      expect(result.length).toBe(5040); // 7! = 5040
      expect(result[0]).toBe("1 2 3 4 5 6 7");
      expect(result[result.length - 1]).toBe("7 6 5 4 3 2 1");
    });

    it("n=8: 最大边界值", () => {
      const result = fn1(8);
      expect(result.length).toBe(40320); // 8! = 40320
      expect(result[0]).toBe("1 2 3 4 5 6 7 8");
      expect(result[result.length - 1]).toBe("8 7 6 5 4 3 2 1");

      // 验证字典序：检查前几个和后几个排列
      expect(result.slice(0, 5)).toEqual([
        "1 2 3 4 5 6 7 8",
        "1 2 3 4 5 6 8 7",
        "1 2 3 4 5 7 6 8",
        "1 2 3 4 5 7 8 6",
        "1 2 3 4 5 8 6 7",
      ]);

      expect(result.slice(-5)).toEqual([
        "8 7 6 5 4 1 3 2",
        "8 7 6 5 4 2 1 3",
        "8 7 6 5 4 2 3 1",
        "8 7 6 5 4 3 1 2",
        "8 7 6 5 4 3 2 1",
      ]);
    });

    it("验证字典序排列", () => {
      // 对于 n=3，验证排列按字典序排列
      const result3 = fn1(3);
      for (let i = 0; i < result3.length - 1; i++) {
        expect(result3[i] < result3[i + 1]).toBe(true);
      }

      // 对于 n=4，验证排列按字典序排列
      const result4 = fn1(4);
      for (let i = 0; i < result4.length - 1; i++) {
        expect(result4[i] < result4[i + 1]).toBe(true);
      }
    });
  });
});

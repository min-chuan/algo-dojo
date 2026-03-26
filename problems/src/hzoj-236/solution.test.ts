import { describe, it, expect } from "vitest";
import { fn1 } from "./solution";

describe("递归实现组合型枚举", () => {
  describe("fn1", () => {
    it("n=3, m=2: 样例输入1", () => {
      expect(fn1(3, 2)).toEqual(["1 2", "1 3", "2 3"]);
    });

    it("n=5, m=3: 样例输入2", () => {
      expect(fn1(5, 3)).toEqual([
        "1 2 3",
        "1 2 4",
        "1 2 5",
        "1 3 4",
        "1 3 5",
        "1 4 5",
        "2 3 4",
        "2 3 5",
        "2 4 5",
        "3 4 5",
      ]);
    });

    it("n=4, m=1: 只选1个数", () => {
      expect(fn1(4, 1)).toEqual(["1", "2", "3", "4"]);
    });

    it("n=4, m=4: 全选所有数", () => {
      expect(fn1(4, 4)).toEqual(["1 2 3 4"]);
    });

    it("n=5, m=2: 选2个数的组合", () => {
      expect(fn1(5, 2)).toEqual([
        "1 2",
        "1 3",
        "1 4",
        "1 5",
        "2 3",
        "2 4",
        "2 5",
        "3 4",
        "3 5",
        "4 5",
      ]);
    });

    it("边界情况: n=1, m=1", () => {
      expect(fn1(1, 1)).toEqual(["1"]);
    });

    it("边界情况: n=2, m=1", () => {
      expect(fn1(2, 1)).toEqual(["1", "2"]);
    });

    it("边界情况: n=2, m=2", () => {
      expect(fn1(2, 2)).toEqual(["1 2"]);
    });

    it("边界情况: n=3, m=3", () => {
      expect(fn1(3, 3)).toEqual(["1 2 3"]);
    });

    it("边界情况: n=10, m=5", () => {
      // 测试最大边界 n=10, m=5
      const result = fn1(10, 5);
      expect(result.length).toBe(252); // C(10,5) = 252
      expect(result[0]).toBe("1 2 3 4 5");
      expect(result[result.length - 1]).toBe("6 7 8 9 10");
    });
  });
});

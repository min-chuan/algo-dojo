import { describe, it, expect } from "vitest";
import { fn1 } from "./solution";

describe("递归实现指数型枚举", () => {
  describe("fn1", () => {
    it("n=1: 只有一个元素", () => {
      expect(fn1(1)).toEqual(["1"]);
    });

    it("n=2: 两个元素的所有子集", () => {
      expect(fn1(2)).toEqual(["1", "1 2", "2"]);
    });

    it("n=3: 样例输入1", () => {
      expect(fn1(3)).toEqual(["1", "1 2", "1 2 3", "1 3", "2", "2 3", "3"]);
    });

    it("n=4: 样例输入2", () => {
      expect(fn1(4)).toEqual([
        "1",
        "1 2",
        "1 2 3",
        "1 2 3 4",
        "1 2 4",
        "1 3",
        "1 3 4",
        "1 4",
        "2",
        "2 3",
        "2 3 4",
        "2 4",
        "3",
        "3 4",
        "4",
      ]);
    });
  });
});

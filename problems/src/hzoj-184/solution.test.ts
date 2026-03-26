import { describe, it, expect } from "vitest";
import { fn1 } from "./solution";

describe("路飞吃桃", () => {
  describe("递归解法", () => {
    it("第2天剩1个桃子，初始应有4个", () => {
      expect(fn1(2)).toBe(4);
    });

    it("第3天剩1个桃子，初始应有10个", () => {
      expect(fn1(3)).toBe(10);
    });

    it("第4天剩1个桃子，初始应有22个", () => {
      expect(fn1(4)).toBe(22);
    });

    it("第5天剩1个桃子，初始应有46个", () => {
      expect(fn1(5)).toBe(46);
    });

    it("边界情况：第1天剩1个桃子", () => {
      expect(fn1(1)).toBe(1);
    });
  });
});

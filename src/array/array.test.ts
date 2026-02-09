import { describe, it, expect } from "bun:test";
import "../index";

describe("Array Extensions", () => {
  describe("first", () => {
    it("should return first element", () => {
      expect([1, 2, 3].first()).toBe(1);
    });

    it("should return first n elements", () => {
      expect([1, 2, 3].first(2)).toEqual([1, 2]);
    });

    it("should return empty array for empty array", () => {
      expect(([] as number[]).first()).toBe(undefined);
    });
  });

  describe("last", () => {
    it("should return last element", () => {
      expect([1, 2, 3].last()).toBe(3);
    });

    it("should return last n elements", () => {
      expect([1, 2, 3].last(2)).toEqual([2, 3]);
    });
  });

  describe("second", () => {
    it("should return second element", () => {
      expect([1, 2, 3].second()).toBe(2);
    });

    it("should return undefined for small arrays", () => {
      expect([1].second()).toBe(undefined);
    });
  });

  describe("third", () => {
    it("should return third element", () => {
      expect([1, 2, 3, 4].third()).toBe(3);
    });
  });

  describe("flatten", () => {
    it("should flatten nested arrays", () => {
      expect([1, [2, 3], 4].flatten()).toEqual([1, 2, 3, 4]);
    });

    it("should support depth parameter", () => {
      expect([1, [2, [3, 4]], 5].flatten(1)).toEqual([1, 2, [3, 4], 5]);
    });
  });

  describe("compact", () => {
    it("should remove null and undefined values", () => {
      expect([1, null, 2, undefined, 3].compact()).toEqual([1, 2, 3]);
    });
  });

  describe("uniq", () => {
    it("should remove duplicates", () => {
      expect([1, 2, 2, 3, 1].uniq()).toEqual([1, 2, 3]);
    });
  });

  describe("sample", () => {
    it("should return random element", () => {
      const arr = [1, 2, 3, 4, 5];
      const sample = arr.sample();
      expect(arr.includes(sample as number)).toBe(true);
    });

    it("should return n random elements", () => {
      const arr = [1, 2, 3, 4, 5];
      const samples = arr.sample(3) as number[];
      expect(samples.length).toBe(3);
    });
  });

  describe("shuffle", () => {
    it("should shuffle array", () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = arr.shuffle();
      expect(shuffled.length).toBe(arr.length);
      expect(shuffled.every((x) => arr.includes(x))).toBe(true);
    });

    it("should not modify original array", () => {
      const original = [1, 2, 3];
      const copy = [...original];
      original.shuffle();
      expect(original).toEqual(copy);
    });
  });

  describe("groupBy", () => {
    it("should group by condition", () => {
      const groups = [1, 2, 3, 4].groupBy((x) => (x % 2 === 0 ? "even" : "odd"));
      expect(groups.get("odd")).toEqual([1, 3]);
      expect(groups.get("even")).toEqual([2, 4]);
    });
  });

  describe("indexBy", () => {
    it("should create map with custom keys", () => {
      const users = [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ];
      const index = users.indexBy((u) => u.id);
      expect(index.get(1)).toEqual({ id: 1, name: "Alice" });
    });
  });

  describe("count", () => {
    it("should count elements", () => {
      expect([1, 2, 3].count()).toBe(3);
    });

    it("should count matching elements", () => {
      expect([1, 2, 3, 4].count((x) => x > 2)).toBe(2);
    });

    it("should count specific value", () => {
      expect([1, 2, 2, 3].count(2)).toBe(2);
    });
  });

  describe("includes", () => {
    it("should check if array includes value", () => {
      expect([1, 2, 3].includes(2)).toBe(true);
      expect([1, 2, 3].includes(4)).toBe(false);
    });
  });

  describe("exclude", () => {
    it("should exclude value from array", () => {
      expect([1, 2, 3, 2].exclude(2)).toEqual([1, 3]);
    });
  });

  describe("sum", () => {
    it("should sum numeric values", () => {
      expect([1, 2, 3, 4].sum()).toBe(10);
    });
  });

  describe("average", () => {
    it("should calculate average", () => {
      expect([1, 2, 3, 4].average()).toBe(2.5);
    });
  });

  describe("min", () => {
    it("should find minimum value", () => {
      expect([3, 1, 4, 1, 5].min()).toBe(1);
    });
  });

  describe("max", () => {
    it("should find maximum value", () => {
      expect([3, 1, 4, 1, 5].max()).toBe(5);
    });
  });

  describe("pluck", () => {
    it("should extract property from objects", () => {
      const users = [
        { name: "Alice", age: 30 },
        { name: "Bob", age: 25 },
      ];
      expect(users.pluck("name")).toEqual(["Alice", "Bob"]);
    });
  });

  describe("chunk", () => {
    it("should split array into chunks", () => {
      expect([1, 2, 3, 4, 5].chunk(2)).toEqual([[1, 2], [3, 4], [5]]);
    });
  });

  describe("rotate", () => {
    it("should rotate array", () => {
      expect([1, 2, 3, 4].rotate(1)).toEqual([2, 3, 4, 1]);
      expect([1, 2, 3, 4].rotate(2)).toEqual([3, 4, 1, 2]);
    });
  });

  describe("blank", () => {
    it("should detect empty arrays", () => {
      expect(([] as number[]).blank()).toBe(true);
      expect([1].blank()).toBe(false);
    });
  });

  describe("present", () => {
    it("should detect non-empty arrays", () => {
      expect([1].present()).toBe(true);
      expect(([] as number[]).isPresent()).toBe(false);
    });
  });

  describe("many", () => {
    it("should return true if length > 1", () => {
      expect([1, 2].many()).toBe(true);
      expect([1].many()).toBe(false);
    });

    it("should check condition", () => {
      expect([1, 2, 3].many((n) => n > 1)).toBe(true);
      expect([1, 2].many((n) => n > 1)).toBe(false);
    });
  });

  describe("toSentence", () => {
    it("should format empty array", () => {
      expect([].toSentence()).toBe("");
    });

    it("should format one element", () => {
      expect(["a"].toSentence()).toBe("a");
    });

    it("should format two elements", () => {
      expect(["a", "b"].toSentence()).toBe("a and b");
    });

    it("should format multiple elements", () => {
      expect(["a", "b", "c"].toSentence()).toBe("a, b, and c");
    });
  });

  describe("all", () => {
    it("should check if all elements match condition", () => {
      expect([2, 4, 6].all((x) => x % 2 === 0)).toBe(true);
      expect([2, 3, 4].all((x) => x % 2 === 0)).toBe(false);
    });

    it("should check if all elements are truthy", () => {
      expect([1, 2, 3].all()).toBe(true);
      expect([1, 0, 3].all()).toBe(false);
    });
  });

  describe("any", () => {
    it("should check if any element matches condition", () => {
      expect([1, 2, 3].any((x) => x > 2)).toBe(true);
      expect([1, 2, 3].any((x) => x > 5)).toBe(false);
    });

    it("should check if any element is truthy", () => {
      expect([0, false, 1].any()).toBe(true);
      expect([0, false, null].any()).toBe(false);
    });
  });
});

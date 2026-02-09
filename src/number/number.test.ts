import { describe, it, expect } from "bun:test";
import "../index";

describe("Number Extensions", () => {
  describe("abs", () => {
    it("should return absolute value", () => {
      expect((-5).abs()).toBe(5);
      expect((5).abs()).toBe(5);
      expect((0).abs()).toBe(0);
    });
  });

  describe("ceil", () => {
    it("should round up", () => {
      expect((4.3).ceil()).toBe(5);
      expect((4.0).ceil()).toBe(4);
    });
  });

  describe("floor", () => {
    it("should round down", () => {
      expect((4.7).floor()).toBe(4);
      expect((4.0).floor()).toBe(4);
    });
  });

  describe("round", () => {
    it("should round to nearest integer", () => {
      expect((4.5).round()).toBe(5);
      expect((4.6).round()).toBe(5);
    });

    it("should round to specific digits", () => {
      expect((4.567).round(2)).toBe(4.57);
      expect((4.567).round(1)).toBe(4.6);
    });
  });

  describe("toMoney", () => {
    it("should format as money", () => {
      expect((10.5).toMoney()).toBe("$10.50");
      expect((10.5).toMoney("€")).toBe("€10.50");
    });
  });

  describe("clamp", () => {
    it("should clamp value between min and max", () => {
      expect((5).clamp(0, 10)).toBe(5);
      expect((15).clamp(0, 10)).toBe(10);
      expect((-5).clamp(0, 10)).toBe(0);
    });
  });

  describe("ordinalize", () => {
    it("should add ordinal suffix", () => {
      expect((1).ordinalize()).toBe("1st");
      expect((2).ordinalize()).toBe("2nd");
      expect((3).ordinalize()).toBe("3rd");
      expect((4).ordinalize()).toBe("4th");
      expect((21).ordinalize()).toBe("21st");
      expect((22).ordinalize()).toBe("22nd");
      expect((11).ordinalize()).toBe("11th");
      expect((12).ordinalize()).toBe("12th");
      expect((13).ordinalize()).toBe("13th");
    });
  });

  describe("humanize", () => {
    it("should format large numbers", () => {
      expect((1000).humanize()).toBe("1K");
      expect((1500).humanize()).toBe("1.5K");
      expect((1000000).humanize()).toBe("1M");
      expect((1000000000).humanize()).toBe("1B");
    });
  });

  describe("byteSize", () => {
    it("should format bytes", () => {
      expect((1024).byteSize()).toBe("1 KB");
      expect((1048576).byteSize()).toBe("1 MB");
      expect((1073741824).byteSize()).toBe("1 GB");
    });
  });

  describe("even", () => {
    it("should detect even numbers", () => {
      expect((2).even()).toBe(true);
      expect((3).even()).toBe(false);
      expect((0).even()).toBe(true);
    });
  });

  describe("odd", () => {
    it("should detect odd numbers", () => {
      expect((2).odd()).toBe(false);
      expect((3).odd()).toBe(true);
      expect((0).odd()).toBe(false);
    });
  });

  describe("zero", () => {
    it("should detect zero", () => {
      expect((0).zero()).toBe(true);
      expect((1).zero()).toBe(false);
      expect((-1).zero()).toBe(false);
    });
  });

  describe("positive", () => {
    it("should detect positive numbers", () => {
      expect((1).positive()).toBe(true);
      expect((0).positive()).toBe(false);
      expect((-1).positive()).toBe(false);
    });
  });

  describe("negative", () => {
    it("should detect negative numbers", () => {
      expect((-1).negative()).toBe(true);
      expect((0).negative()).toBe(false);
      expect((1).negative()).toBe(false);
    });
  });

  describe("nonzero", () => {
    it("should detect non-zero numbers", () => {
      expect((1).nonzero()).toBe(true);
      expect((0).nonzero()).toBe(false);
      expect((-1).nonzero()).toBe(true);
    });
  });

  describe("times", () => {
    it("should iterate n times", () => {
      const result = (3).times();
      expect(result).toEqual([0, 1, 2]);
    });

    it("should call callback n times", () => {
      const result: number[] = [];
      (3).times((i) => result.push(i));
      expect(result).toEqual([0, 1, 2]);
    });
  });

  describe("upto", () => {
    it("should iterate from number up to limit", () => {
      const result = (2).upto(5);
      expect(result).toEqual([2, 3, 4, 5]);
    });

    it("should call callback for each iteration", () => {
      const result: number[] = [];
      (2).upto(5, (i) => result.push(i));
      expect(result).toEqual([2, 3, 4, 5]);
    });
  });

  describe("downto", () => {
    it("should iterate from number down to limit", () => {
      const result = (5).downto(2);
      expect(result).toEqual([5, 4, 3, 2]);
    });

    it("should call callback for each iteration", () => {
      const result: number[] = [];
      (5).downto(2, (i) => result.push(i));
      expect(result).toEqual([5, 4, 3, 2]);
    });
  });
});

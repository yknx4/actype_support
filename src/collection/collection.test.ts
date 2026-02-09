import { describe, it, expect } from "bun:test";
import "../index";

describe("Collection Extensions", () => {
    describe("minBy", () => {
        it("should find element with minimum value by key", () => {
            const list = [{ a: 1 }, { a: 2 }, { a: 3 }];
            expect(list.minBy(x => x.a)).toEqual({ a: 1 });
        });

        it("should return undefined for empty array", () => {
            expect([].minBy(x => x)).toBeUndefined();
        });
    });

    describe("maxBy", () => {
        it("should find element with maximum value by key", () => {
            const list = [{ a: 1 }, { a: 2 }, { a: 3 }];
            expect(list.maxBy(x => x.a)).toEqual({ a: 3 });
        });
    });

    describe("sortBy", () => {
        it("should sort by calculated key", () => {
            const list = ["ccc", "a", "bb"];
            expect(list.sortBy(x => x.length)).toEqual(["a", "bb", "ccc"]);
        });
    });

    describe("reverseSortBy", () => {
        it("should sort descending by calculated key", () => {
            const list = ["ccc", "a", "bb"];
            expect(list.reverseSortBy(x => x.length)).toEqual(["ccc", "bb", "a"]);
        });
    });

    describe("sumBy", () => {
        it("should sum by calculated key", () => {
            const list = [{ a: 1 }, { a: 2 }, { a: 3 }];
            expect(list.sumBy(x => x.a)).toBe(6);
        });
    });

    describe("averageBy", () => {
        it("should calculate average by calculated key", () => {
            const list = [{ a: 1 }, { a: 2 }, { a: 3 }];
            expect(list.averageBy(x => x.a)).toBe(2);
        });

        it("should return 0 for empty array", () => {
            expect([].averageBy((x: any) => x.a)).toBe(0);
        });
    });

    describe("partition", () => {
        it("should split array into two arrays based on predicate", () => {
            const [evens, odds] = [1, 2, 3, 4].partition(x => x % 2 === 0);
            expect(evens).toEqual([2, 4]);
            expect(odds).toEqual([1, 3]);
        });
    });
});

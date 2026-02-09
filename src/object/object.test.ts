import { describe, it, expect } from "bun:test";
import "../index";

describe("Object Extensions", () => {
    describe("deepMerge", () => {
        it("should merge nested objects", () => {
            const obj1 = { a: 1, b: { c: 2 } };
            const obj2 = { b: { d: 3 } } as any;
            expect(obj1.deepMerge(obj2)).toEqual({ a: 1, b: { c: 2, d: 3 } });
        });
    });

    describe("slice", () => {
        it("should return object with only specified keys", () => {
            const obj = { a: 1, b: 2, c: 3 };
            expect(obj.slice(["a", "c"])).toEqual({ a: 1, c: 3 });
        });
    });

    describe("except", () => {
        it("should return object without specified keys", () => {
            const obj = { a: 1, b: 2, c: 3 };
            expect(obj.except(["b"] as any)).toEqual({ a: 1, c: 3 });
        });
    });

    describe("stringifyKeys", () => {
        it("should converts keys to strings", () => {
            const obj = { a: 1, b: 2 };
            expect(obj.stringifyKeys()).toEqual({ "a": 1, "b": 2 });
        });
    });

    describe("toQuery", () => {
        it("should convert to query string", () => {
            const obj = { a: 1, b: "hello" };
            expect(obj.toQuery()).toBe("a=1&b=hello");
        });
    });

    describe("assertValidKeys", () => {
        it("should throw error for invalid keys", () => {
            const obj = { a: 1, b: 2 };
            expect(() => obj.assertValidKeys("a")).toThrow();
        });

        it("should not throw for valid keys", () => {
            const obj = { a: 1 };
            expect(() => obj.assertValidKeys("a")).not.toThrow();
        });
    });

    describe("isBlank", () => {
        it("should return true for empty object", () => {
            expect({}.isBlank()).toBe(true);
        });

        it("should return false for non-empty object", () => {
            expect({ a: 1 }.isBlank()).toBe(false);
        });
    });

    describe("isPresent", () => {
        it("should return false for empty object", () => {
            expect({}.isPresent()).toBe(false);
        });

        it("should return true for non-empty object", () => {
            expect({ a: 1 }.isPresent()).toBe(true);
        });
    });

    describe("presence", () => {
        it("should return undefined for empty object", () => {
            expect({}.presence()).toBeUndefined();
        });

        it("should return itself for non-empty object", () => {
            const obj = { a: 1 };
            expect(obj.presence()).toBe(obj);
        });
    });

    describe("try", () => {
        it("should call existing method", () => {
            const obj = { hello: () => "world" };
            expect(obj.try("hello")).toBe("world");
        });

        it("should return undefined for non-existing method", () => {
            expect({}.try("hello")).toBeUndefined();
        });
    });

    describe("isIn", () => {
        it("should check if in array", () => {
            expect("a".isIn(["a", "b"] as any)).toBe(true);
            expect("c".isIn(["a", "b"] as any)).toBe(false);
        });

        it("should check if in string", () => {
            expect("a".isIn("abc")).toBe(true);
            expect("d".isIn("abc")).toBe(false);
        });
    });
});

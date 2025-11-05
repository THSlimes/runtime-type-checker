import { describe, expect, test } from '@jest/globals';
import { any } from '../../../src';

describe("casts to any should return same value", () => {
    test("string", () => expect(any.cast("string")).toBe("string"));
    test("number", () => expect(any.cast(0)).toBe(0));
    test("bigint", () => expect(any.cast(0n)).toBe(0n));
    test("boolean", () => expect(any.cast(false)).toBe(false));
    test("undefined", () => expect(any.cast(undefined)).toBe(undefined));
    test("symbol", () => expect(any.cast(Symbol.iterator)).toBe(Symbol.iterator));
    test("null", () => expect(any.cast(null)).toBe(null));
    test("array", () => expect(any.cast([1, 2, 3])).toEqual([1, 2, 3]));
    test("object", () => expect(any.cast({ a: 1, b: 2 })).toEqual({ a: 1, b: 2 }));
});
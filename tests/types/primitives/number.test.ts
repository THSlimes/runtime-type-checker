import { describe, expect, test } from '@jest/globals';
import { number } from '../../../src';

describe("casts to number should only work for number", () => {
    test("number", () => expect(number.cast(0)).toBe(0));

    test("string", () => expect(() => number.cast("string")).toThrow());
    test("bigint", () => expect(() => number.cast(0n)).toThrow());
    test("boolean", () => expect(() => number.cast(false)).toThrow());
    test("undefined", () => expect(() => number.cast(undefined)).toThrow());
    test("symbol", () => expect(() => number.cast(Symbol.iterator)).toThrow());
    test("null", () => expect(() => number.cast(null)).toThrow());
    test("array", () => expect(() => number.cast([1, 2, 3])).toThrow());
    test("object", () => expect(() => number.cast({ a: 1, b: 2 })).toThrow());
});
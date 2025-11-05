import { describe, expect, test } from '@jest/globals';
import { string } from '../../../src';

describe("casts to string should only work for strings", () => {
    test("string", () => expect(string.cast("string")).toBe("string"));

    test("number", () => expect(() => string.cast(0)).toThrow());
    test("bigint", () => expect(() => string.cast(0n)).toThrow());
    test("boolean", () => expect(() => string.cast(false)).toThrow());
    test("undefined", () => expect(() => string.cast(undefined)).toThrow());
    test("symbol", () => expect(() => string.cast(Symbol.iterator)).toThrow());
    test("null", () => expect(() => string.cast(null)).toThrow());
    test("array", () => expect(() => string.cast([1, 2, 3])).toThrow());
    test("object", () => expect(() => string.cast({ a: 1, b: 2 })).toThrow());
});
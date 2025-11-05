import { describe, expect, test } from '@jest/globals';
import { never } from '../../../src';

describe("casts to never should fail", () => {
    test("string", () => expect(() => never.cast("string")).toThrow());
    test("number", () => expect(() => never.cast(0)).toThrow());
    test("bigint", () => expect(() => never.cast(0n)).toThrow());
    test("boolean", () => expect(() => never.cast(false)).toThrow());
    test("undefined", () => expect(() => never.cast(undefined)).toThrow());
    test("symbol", () => expect(() => never.cast(Symbol.iterator)).toThrow());
    test("null", () => expect(() => never.cast(null)).toThrow());
    test("array", () => expect(() => never.cast([1, 2, 3])).toThrow());
    test("object", () => expect(() => never.cast({ a: 1, b: 2 })).toThrow());
});
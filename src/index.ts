import { AnyType, BigIntType, BooleanType, NeverType, NullType, NumberType, StringType, SymbolType, UndefinedType } from "./types";

export const never = NeverType.INSTANCE;
export const any = AnyType.INSTANCE;

export const string = StringType.INSTANCE;
export const number = NumberType.INSTANCE;
export const bigint = BigIntType.INSTANCE;
export const boolean = BooleanType.INSTANCE;
export const undefinedType = UndefinedType.INSTANCE;
export const symbol = SymbolType.INSTANCE;
export const nullType = NullType.INSTANCE;
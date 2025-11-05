export class TypeCastError extends TypeError {

    public constructor(message: string, options?: ErrorOptions) {
        super(message, options);
    }



    public static fromCast(value: unknown, type: Type<any>, reason?: string): TypeCastError {
        return reason ?
            new TypeCastError(`value ${TypeCastError.stringify(value)} is not assignable to type ${type.name} :: ${reason}`) :
            new TypeCastError(`value ${TypeCastError.stringify(value)} is not assignable to type ${type.name}`);
    }

    private static stringify(v: unknown): string {
        switch (typeof v) {
            case "string":
                return `"${v.replaceAll('\\', "\\\\").replaceAll('\"', "\\\"")}"`;
            case "number":
            case "boolean":
            case "symbol":
            case "function":
                return v.toString();
            case "bigint":
                return v.toString() + 'n';
            case "undefined":
                return "undefined";
            case "object":
                if (v === null) return "null";
                else return `{ ${Object.entries(v).map(([k, v]) => `${this.stringify(k)}: ${this.stringify(v)}`).join(", ")} }`;
        }
    }

}

export default abstract class Type<T> {

    public readonly name: string;

    public constructor(name: string) {
        this.name = name;
    }



    protected abstract isExtendedBy<O>(other: Type<O>): boolean;

    /**
     * Determines whether the given Type extends this Type.
     * @param other other Type
     * @returns `true` if `this` extends `other`, `false` otherwise
     */
    public extends<O>(other: Type<O>): boolean {
        return other.isExtendedBy(this);
    }

    public equals<O>(other: Type<O>): boolean {
        return this.extends(other) && other.extends(this);
    }


    protected abstract doCast(v: unknown): T;

    /**
     * Attempts to cast the given value to this Type.
     * @param v value to cast
     * @returns `v` as this Type
     * @throws TypeCastError if `v` is not assignable to this Type
     */
    public cast(v: unknown): T {
        try {
            return this.doCast(v);
        }
        catch (e) {
            if (!(e instanceof TypeCastError)) throw e;

            throw TypeCastError.fromCast(v, this, e.message);
        }
    }

    /**
     * Checks whether the given value is assignable to this Type.
     * @param v value to check
     * @returns `true` if `v` can be assigned to this Type, `false` otherwise
     */
    public check(v: unknown): v is T {
        try {
            this.cast(v);
            return true; // cast successful
        }
        catch (_) {
            return false; // cast failed
        }
    }

    /**
     * Computes the union with the given type.
     * @param other Type to compute union with
     * @returns union Type of `this` and `other`
     */
    public or<O>(other: Type<O>): Type<T | O> {
        if (this.extends(other)) return other;
        else if (other.extends(this)) return this;
        else return new UnionType<T | O>(this, other);
    }

    public optional(): Type<T | undefined> {
        return this.or(UndefinedType.INSTANCE);
    }

    public nullable(): Type<T | null> {
        return this.or(NullType.INSTANCE);
    }

    /**
     * Computes the intersection with the given type.
     * @param other Type to compute intersection with
     * @returns intersection Type of `this` and `other`
     */
    public and<O>(other: Type<O>): Type<T & O> {
        if (this.extends(other)) return this as Type<T & O>;
        else if (other.extends(this)) return other as Type<T & O>;
        else return NeverType.INSTANCE;
    }


    /**
     * Gives the Type of an array of this Type.
     * @returns array Type of `this`
     */
    public array(): Type<T[]> {
        return new ArrayType(this);
    }

}


// PRIMITIVE TYPES


export class NeverType extends Type<never> {

    public static INSTANCE = new NeverType();

    private constructor() {
        super("never");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType;
    }

    protected override doCast(v: unknown): never {
        throw new TypeCastError("no value can be assigned to the never type");
    }

}

export class AnyType extends Type<any> {

    public static INSTANCE = new AnyType();

    private constructor() {
        super("any");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return true;
    }

    protected override doCast(v: unknown) {
        return v;
    }

}

export class StringType extends Type<string> {

    public static INSTANCE = new StringType();

    private constructor() {
        super("string");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || other instanceof StringType;
    }

    protected override doCast(v: unknown): string {
        if (typeof v !== "string") throw new TypeCastError("value is not a string");

        return v;
    }

}

export class NumberType extends Type<number> {

    public static INSTANCE = new NumberType();

    private constructor() {
        super("number");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || other instanceof NumberType;
    }

    protected override doCast(v: unknown): number {
        if (typeof v !== "number") throw new TypeCastError("value is not a number");

        return v;
    }

}

export class BigIntType extends Type<bigint> {

    public static INSTANCE = new BigIntType();

    private constructor() {
        super("bigint");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || other instanceof BigIntType;
    }

    protected override doCast(v: unknown): bigint {
        if (typeof v !== "bigint") throw new TypeCastError("value is not a bigint");

        return v;
    }

}

export class BooleanType extends Type<boolean> {

    public static INSTANCE = new BooleanType();

    private constructor() {
        super("boolean");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || other instanceof BigIntType;
    }

    protected override doCast(v: unknown): boolean {
        if (typeof v !== "boolean") throw new TypeCastError("value is not a boolean");

        return v;
    }

}

export class UndefinedType extends Type<undefined> {

    public static INSTANCE = new UndefinedType();

    private constructor() {
        super("undefined");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType || other instanceof UndefinedType;
    }

    protected override doCast(v: unknown): undefined {
        if (v !== undefined) throw new TypeCastError("value is not undefined");

        return undefined;
    }

}

export class SymbolType extends Type<symbol> {

    public static INSTANCE = new SymbolType();

    private constructor() {
        super("symbol");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || other instanceof BigIntType;
    }

    protected override doCast(v: unknown): symbol {
        if (typeof v !== "symbol") throw new TypeCastError("value is not a symbol");

        return v;
    }

}

export class NullType extends Type<null> {

    public static INSTANCE = new NullType();

    private constructor() {
        super("null");
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType || other instanceof NullType;
    }

    protected override doCast(v: unknown): null {
        if (v !== null) throw new TypeCastError("value is not null");

        return null;
    }

}

class UnionType<T> extends Type<T> {

    private readonly components: readonly Type<T>[];

    public constructor(...components: Type<T>[]) {
        // flatten UnionType instances
        for (let i = 0; i < components.length; i++) {
            const c = components[i];
            if (c instanceof UnionType) {
                components.splice(i, 1, ...c.components);
                i--;
            }
        }

        super(components.map(c => c.name).join(" | "));

        this.components = Object.freeze(components);
    }

    public override and<O>(other: Type<O>): Type<T & O> {
        if (other instanceof UnionType) {
            return new UnionType(...this.components.filter(tc => tc.extends(other))) as UnionType<T & O>;
        }
        else if (this.components.some(c => other.extends(c))) return other as Type<T & O>;
        else return NeverType.INSTANCE;
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return this.components.some(c => other.extends(c));
    }

    protected override doCast(v: unknown): T {
        const errors: TypeCastError[] = [];

        for (const c of this.components) {
            try {
                return c.cast(v);
            }
            catch (e) {
                if (!(e instanceof TypeCastError)) throw e;

                errors.push(e);
            }
        }

        throw new TypeCastError(`value is not assignable to any component type (${errors.map(e => e.message).join("; ")})`);
    }

}

class ArrayType<T> extends Type<T[]> {

    private readonly elementType: Type<T>;

    public constructor(elementType: Type<T>) {
        super(elementType.name + "[]");

        this.elementType = elementType;
    }

    protected override isExtendedBy<O>(other: Type<O>): boolean {
        return other instanceof NeverType
            || (other instanceof ArrayType && other.elementType.extends(this.elementType));
    }

    protected override doCast(v: unknown): T[] {
        if (!Array.isArray(v)) throw new TypeCastError("value is not an array");

        return v.map(e => this.elementType.cast(e));
    }

}

/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model FileMove
 * 
 */
export type FileMove = $Result.DefaultSelection<Prisma.$FileMovePayload>
/**
 * Model NotificationWindow
 * 
 */
export type NotificationWindow = $Result.DefaultSelection<Prisma.$NotificationWindowPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  client: 'client',
  admin: 'admin'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fileMove`: Exposes CRUD operations for the **FileMove** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FileMoves
    * const fileMoves = await prisma.fileMove.findMany()
    * ```
    */
  get fileMove(): Prisma.FileMoveDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notificationWindow`: Exposes CRUD operations for the **NotificationWindow** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NotificationWindows
    * const notificationWindows = await prisma.notificationWindow.findMany()
    * ```
    */
  get notificationWindow(): Prisma.NotificationWindowDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    FileMove: 'FileMove',
    NotificationWindow: 'NotificationWindow'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "fileMove" | "notificationWindow"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      FileMove: {
        payload: Prisma.$FileMovePayload<ExtArgs>
        fields: Prisma.FileMoveFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FileMoveFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FileMoveFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          findFirst: {
            args: Prisma.FileMoveFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FileMoveFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          findMany: {
            args: Prisma.FileMoveFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>[]
          }
          create: {
            args: Prisma.FileMoveCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          createMany: {
            args: Prisma.FileMoveCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FileMoveCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>[]
          }
          delete: {
            args: Prisma.FileMoveDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          update: {
            args: Prisma.FileMoveUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          deleteMany: {
            args: Prisma.FileMoveDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FileMoveUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FileMoveUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>[]
          }
          upsert: {
            args: Prisma.FileMoveUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FileMovePayload>
          }
          aggregate: {
            args: Prisma.FileMoveAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFileMove>
          }
          groupBy: {
            args: Prisma.FileMoveGroupByArgs<ExtArgs>
            result: $Utils.Optional<FileMoveGroupByOutputType>[]
          }
          count: {
            args: Prisma.FileMoveCountArgs<ExtArgs>
            result: $Utils.Optional<FileMoveCountAggregateOutputType> | number
          }
        }
      }
      NotificationWindow: {
        payload: Prisma.$NotificationWindowPayload<ExtArgs>
        fields: Prisma.NotificationWindowFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotificationWindowFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotificationWindowFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          findFirst: {
            args: Prisma.NotificationWindowFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotificationWindowFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          findMany: {
            args: Prisma.NotificationWindowFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>[]
          }
          create: {
            args: Prisma.NotificationWindowCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          createMany: {
            args: Prisma.NotificationWindowCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotificationWindowCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>[]
          }
          delete: {
            args: Prisma.NotificationWindowDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          update: {
            args: Prisma.NotificationWindowUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          deleteMany: {
            args: Prisma.NotificationWindowDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotificationWindowUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NotificationWindowUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>[]
          }
          upsert: {
            args: Prisma.NotificationWindowUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationWindowPayload>
          }
          aggregate: {
            args: Prisma.NotificationWindowAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotificationWindow>
          }
          groupBy: {
            args: Prisma.NotificationWindowGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationWindowGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotificationWindowCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationWindowCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    fileMove?: FileMoveOmit
    notificationWindow?: NotificationWindowOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    fileMoves: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fileMoves?: boolean | UserCountOutputTypeCountFileMovesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFileMovesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FileMoveWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    chatwootUserId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    chatwootUserId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    passwordHash: string | null
    name: string | null
    role: $Enums.UserRole | null
    chatEnabled: boolean | null
    chatwootUserId: number | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    passwordHash: string | null
    name: string | null
    role: $Enums.UserRole | null
    chatEnabled: boolean | null
    chatwootUserId: number | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    passwordHash: number
    name: number
    role: number
    chatEnabled: number
    chatwootUserId: number
    createdAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    chatwootUserId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    chatwootUserId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    role?: true
    chatEnabled?: true
    chatwootUserId?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    role?: true
    chatEnabled?: true
    chatwootUserId?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    passwordHash?: true
    name?: true
    role?: true
    chatEnabled?: true
    chatwootUserId?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled: boolean
    chatwootUserId: number | null
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    role?: boolean
    chatEnabled?: boolean
    chatwootUserId?: boolean
    createdAt?: boolean
    fileMoves?: boolean | User$fileMovesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    role?: boolean
    chatEnabled?: boolean
    chatwootUserId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    role?: boolean
    chatEnabled?: boolean
    chatwootUserId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    passwordHash?: boolean
    name?: boolean
    role?: boolean
    chatEnabled?: boolean
    chatwootUserId?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "passwordHash" | "name" | "role" | "chatEnabled" | "chatwootUserId" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fileMoves?: boolean | User$fileMovesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      fileMoves: Prisma.$FileMovePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      passwordHash: string
      name: string
      role: $Enums.UserRole
      chatEnabled: boolean
      chatwootUserId: number | null
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fileMoves<T extends User$fileMovesArgs<ExtArgs> = {}>(args?: Subset<T, User$fileMovesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly chatEnabled: FieldRef<"User", 'Boolean'>
    readonly chatwootUserId: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.fileMoves
   */
  export type User$fileMovesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    where?: FileMoveWhereInput
    orderBy?: FileMoveOrderByWithRelationInput | FileMoveOrderByWithRelationInput[]
    cursor?: FileMoveWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FileMoveScalarFieldEnum | FileMoveScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model FileMove
   */

  export type AggregateFileMove = {
    _count: FileMoveCountAggregateOutputType | null
    _avg: FileMoveAvgAggregateOutputType | null
    _sum: FileMoveSumAggregateOutputType | null
    _min: FileMoveMinAggregateOutputType | null
    _max: FileMoveMaxAggregateOutputType | null
  }

  export type FileMoveAvgAggregateOutputType = {
    id: number | null
    attachmentId: number | null
    conversationId: number | null
    movedByAdminId: number | null
  }

  export type FileMoveSumAggregateOutputType = {
    id: number | null
    attachmentId: number | null
    conversationId: number | null
    movedByAdminId: number | null
  }

  export type FileMoveMinAggregateOutputType = {
    id: number | null
    attachmentId: number | null
    conversationId: number | null
    contactIdentifier: string | null
    destination: string | null
    movedByAdminId: number | null
    movedAt: Date | null
    archivePath: string | null
    copiedAt: Date | null
    noteAttemptedAt: Date | null
    notePostedAt: Date | null
    processingUntil: Date | null
  }

  export type FileMoveMaxAggregateOutputType = {
    id: number | null
    attachmentId: number | null
    conversationId: number | null
    contactIdentifier: string | null
    destination: string | null
    movedByAdminId: number | null
    movedAt: Date | null
    archivePath: string | null
    copiedAt: Date | null
    noteAttemptedAt: Date | null
    notePostedAt: Date | null
    processingUntil: Date | null
  }

  export type FileMoveCountAggregateOutputType = {
    id: number
    attachmentId: number
    conversationId: number
    contactIdentifier: number
    destination: number
    movedByAdminId: number
    movedAt: number
    archivePath: number
    copiedAt: number
    noteAttemptedAt: number
    notePostedAt: number
    processingUntil: number
    _all: number
  }


  export type FileMoveAvgAggregateInputType = {
    id?: true
    attachmentId?: true
    conversationId?: true
    movedByAdminId?: true
  }

  export type FileMoveSumAggregateInputType = {
    id?: true
    attachmentId?: true
    conversationId?: true
    movedByAdminId?: true
  }

  export type FileMoveMinAggregateInputType = {
    id?: true
    attachmentId?: true
    conversationId?: true
    contactIdentifier?: true
    destination?: true
    movedByAdminId?: true
    movedAt?: true
    archivePath?: true
    copiedAt?: true
    noteAttemptedAt?: true
    notePostedAt?: true
    processingUntil?: true
  }

  export type FileMoveMaxAggregateInputType = {
    id?: true
    attachmentId?: true
    conversationId?: true
    contactIdentifier?: true
    destination?: true
    movedByAdminId?: true
    movedAt?: true
    archivePath?: true
    copiedAt?: true
    noteAttemptedAt?: true
    notePostedAt?: true
    processingUntil?: true
  }

  export type FileMoveCountAggregateInputType = {
    id?: true
    attachmentId?: true
    conversationId?: true
    contactIdentifier?: true
    destination?: true
    movedByAdminId?: true
    movedAt?: true
    archivePath?: true
    copiedAt?: true
    noteAttemptedAt?: true
    notePostedAt?: true
    processingUntil?: true
    _all?: true
  }

  export type FileMoveAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FileMove to aggregate.
     */
    where?: FileMoveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileMoves to fetch.
     */
    orderBy?: FileMoveOrderByWithRelationInput | FileMoveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FileMoveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileMoves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileMoves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FileMoves
    **/
    _count?: true | FileMoveCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FileMoveAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FileMoveSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FileMoveMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FileMoveMaxAggregateInputType
  }

  export type GetFileMoveAggregateType<T extends FileMoveAggregateArgs> = {
        [P in keyof T & keyof AggregateFileMove]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFileMove[P]>
      : GetScalarType<T[P], AggregateFileMove[P]>
  }




  export type FileMoveGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FileMoveWhereInput
    orderBy?: FileMoveOrderByWithAggregationInput | FileMoveOrderByWithAggregationInput[]
    by: FileMoveScalarFieldEnum[] | FileMoveScalarFieldEnum
    having?: FileMoveScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FileMoveCountAggregateInputType | true
    _avg?: FileMoveAvgAggregateInputType
    _sum?: FileMoveSumAggregateInputType
    _min?: FileMoveMinAggregateInputType
    _max?: FileMoveMaxAggregateInputType
  }

  export type FileMoveGroupByOutputType = {
    id: number
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedByAdminId: number
    movedAt: Date
    archivePath: string | null
    copiedAt: Date | null
    noteAttemptedAt: Date | null
    notePostedAt: Date | null
    processingUntil: Date | null
    _count: FileMoveCountAggregateOutputType | null
    _avg: FileMoveAvgAggregateOutputType | null
    _sum: FileMoveSumAggregateOutputType | null
    _min: FileMoveMinAggregateOutputType | null
    _max: FileMoveMaxAggregateOutputType | null
  }

  type GetFileMoveGroupByPayload<T extends FileMoveGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FileMoveGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FileMoveGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FileMoveGroupByOutputType[P]>
            : GetScalarType<T[P], FileMoveGroupByOutputType[P]>
        }
      >
    >


  export type FileMoveSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attachmentId?: boolean
    conversationId?: boolean
    contactIdentifier?: boolean
    destination?: boolean
    movedByAdminId?: boolean
    movedAt?: boolean
    archivePath?: boolean
    copiedAt?: boolean
    noteAttemptedAt?: boolean
    notePostedAt?: boolean
    processingUntil?: boolean
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fileMove"]>

  export type FileMoveSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attachmentId?: boolean
    conversationId?: boolean
    contactIdentifier?: boolean
    destination?: boolean
    movedByAdminId?: boolean
    movedAt?: boolean
    archivePath?: boolean
    copiedAt?: boolean
    noteAttemptedAt?: boolean
    notePostedAt?: boolean
    processingUntil?: boolean
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fileMove"]>

  export type FileMoveSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attachmentId?: boolean
    conversationId?: boolean
    contactIdentifier?: boolean
    destination?: boolean
    movedByAdminId?: boolean
    movedAt?: boolean
    archivePath?: boolean
    copiedAt?: boolean
    noteAttemptedAt?: boolean
    notePostedAt?: boolean
    processingUntil?: boolean
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fileMove"]>

  export type FileMoveSelectScalar = {
    id?: boolean
    attachmentId?: boolean
    conversationId?: boolean
    contactIdentifier?: boolean
    destination?: boolean
    movedByAdminId?: boolean
    movedAt?: boolean
    archivePath?: boolean
    copiedAt?: boolean
    noteAttemptedAt?: boolean
    notePostedAt?: boolean
    processingUntil?: boolean
  }

  export type FileMoveOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "attachmentId" | "conversationId" | "contactIdentifier" | "destination" | "movedByAdminId" | "movedAt" | "archivePath" | "copiedAt" | "noteAttemptedAt" | "notePostedAt" | "processingUntil", ExtArgs["result"]["fileMove"]>
  export type FileMoveInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type FileMoveIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type FileMoveIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    movedByAdmin?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $FileMovePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FileMove"
    objects: {
      movedByAdmin: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      attachmentId: number
      conversationId: number
      contactIdentifier: string
      destination: string
      movedByAdminId: number
      movedAt: Date
      archivePath: string | null
      copiedAt: Date | null
      noteAttemptedAt: Date | null
      notePostedAt: Date | null
      processingUntil: Date | null
    }, ExtArgs["result"]["fileMove"]>
    composites: {}
  }

  type FileMoveGetPayload<S extends boolean | null | undefined | FileMoveDefaultArgs> = $Result.GetResult<Prisma.$FileMovePayload, S>

  type FileMoveCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FileMoveFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FileMoveCountAggregateInputType | true
    }

  export interface FileMoveDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FileMove'], meta: { name: 'FileMove' } }
    /**
     * Find zero or one FileMove that matches the filter.
     * @param {FileMoveFindUniqueArgs} args - Arguments to find a FileMove
     * @example
     * // Get one FileMove
     * const fileMove = await prisma.fileMove.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FileMoveFindUniqueArgs>(args: SelectSubset<T, FileMoveFindUniqueArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FileMove that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FileMoveFindUniqueOrThrowArgs} args - Arguments to find a FileMove
     * @example
     * // Get one FileMove
     * const fileMove = await prisma.fileMove.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FileMoveFindUniqueOrThrowArgs>(args: SelectSubset<T, FileMoveFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FileMove that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveFindFirstArgs} args - Arguments to find a FileMove
     * @example
     * // Get one FileMove
     * const fileMove = await prisma.fileMove.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FileMoveFindFirstArgs>(args?: SelectSubset<T, FileMoveFindFirstArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FileMove that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveFindFirstOrThrowArgs} args - Arguments to find a FileMove
     * @example
     * // Get one FileMove
     * const fileMove = await prisma.fileMove.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FileMoveFindFirstOrThrowArgs>(args?: SelectSubset<T, FileMoveFindFirstOrThrowArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FileMoves that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FileMoves
     * const fileMoves = await prisma.fileMove.findMany()
     * 
     * // Get first 10 FileMoves
     * const fileMoves = await prisma.fileMove.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fileMoveWithIdOnly = await prisma.fileMove.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FileMoveFindManyArgs>(args?: SelectSubset<T, FileMoveFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FileMove.
     * @param {FileMoveCreateArgs} args - Arguments to create a FileMove.
     * @example
     * // Create one FileMove
     * const FileMove = await prisma.fileMove.create({
     *   data: {
     *     // ... data to create a FileMove
     *   }
     * })
     * 
     */
    create<T extends FileMoveCreateArgs>(args: SelectSubset<T, FileMoveCreateArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FileMoves.
     * @param {FileMoveCreateManyArgs} args - Arguments to create many FileMoves.
     * @example
     * // Create many FileMoves
     * const fileMove = await prisma.fileMove.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FileMoveCreateManyArgs>(args?: SelectSubset<T, FileMoveCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FileMoves and returns the data saved in the database.
     * @param {FileMoveCreateManyAndReturnArgs} args - Arguments to create many FileMoves.
     * @example
     * // Create many FileMoves
     * const fileMove = await prisma.fileMove.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FileMoves and only return the `id`
     * const fileMoveWithIdOnly = await prisma.fileMove.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FileMoveCreateManyAndReturnArgs>(args?: SelectSubset<T, FileMoveCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FileMove.
     * @param {FileMoveDeleteArgs} args - Arguments to delete one FileMove.
     * @example
     * // Delete one FileMove
     * const FileMove = await prisma.fileMove.delete({
     *   where: {
     *     // ... filter to delete one FileMove
     *   }
     * })
     * 
     */
    delete<T extends FileMoveDeleteArgs>(args: SelectSubset<T, FileMoveDeleteArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FileMove.
     * @param {FileMoveUpdateArgs} args - Arguments to update one FileMove.
     * @example
     * // Update one FileMove
     * const fileMove = await prisma.fileMove.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FileMoveUpdateArgs>(args: SelectSubset<T, FileMoveUpdateArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FileMoves.
     * @param {FileMoveDeleteManyArgs} args - Arguments to filter FileMoves to delete.
     * @example
     * // Delete a few FileMoves
     * const { count } = await prisma.fileMove.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FileMoveDeleteManyArgs>(args?: SelectSubset<T, FileMoveDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FileMoves.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FileMoves
     * const fileMove = await prisma.fileMove.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FileMoveUpdateManyArgs>(args: SelectSubset<T, FileMoveUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FileMoves and returns the data updated in the database.
     * @param {FileMoveUpdateManyAndReturnArgs} args - Arguments to update many FileMoves.
     * @example
     * // Update many FileMoves
     * const fileMove = await prisma.fileMove.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FileMoves and only return the `id`
     * const fileMoveWithIdOnly = await prisma.fileMove.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FileMoveUpdateManyAndReturnArgs>(args: SelectSubset<T, FileMoveUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FileMove.
     * @param {FileMoveUpsertArgs} args - Arguments to update or create a FileMove.
     * @example
     * // Update or create a FileMove
     * const fileMove = await prisma.fileMove.upsert({
     *   create: {
     *     // ... data to create a FileMove
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FileMove we want to update
     *   }
     * })
     */
    upsert<T extends FileMoveUpsertArgs>(args: SelectSubset<T, FileMoveUpsertArgs<ExtArgs>>): Prisma__FileMoveClient<$Result.GetResult<Prisma.$FileMovePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FileMoves.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveCountArgs} args - Arguments to filter FileMoves to count.
     * @example
     * // Count the number of FileMoves
     * const count = await prisma.fileMove.count({
     *   where: {
     *     // ... the filter for the FileMoves we want to count
     *   }
     * })
    **/
    count<T extends FileMoveCountArgs>(
      args?: Subset<T, FileMoveCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FileMoveCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FileMove.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FileMoveAggregateArgs>(args: Subset<T, FileMoveAggregateArgs>): Prisma.PrismaPromise<GetFileMoveAggregateType<T>>

    /**
     * Group by FileMove.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FileMoveGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FileMoveGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FileMoveGroupByArgs['orderBy'] }
        : { orderBy?: FileMoveGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FileMoveGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFileMoveGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FileMove model
   */
  readonly fields: FileMoveFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FileMove.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FileMoveClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    movedByAdmin<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FileMove model
   */
  interface FileMoveFieldRefs {
    readonly id: FieldRef<"FileMove", 'Int'>
    readonly attachmentId: FieldRef<"FileMove", 'Int'>
    readonly conversationId: FieldRef<"FileMove", 'Int'>
    readonly contactIdentifier: FieldRef<"FileMove", 'String'>
    readonly destination: FieldRef<"FileMove", 'String'>
    readonly movedByAdminId: FieldRef<"FileMove", 'Int'>
    readonly movedAt: FieldRef<"FileMove", 'DateTime'>
    readonly archivePath: FieldRef<"FileMove", 'String'>
    readonly copiedAt: FieldRef<"FileMove", 'DateTime'>
    readonly noteAttemptedAt: FieldRef<"FileMove", 'DateTime'>
    readonly notePostedAt: FieldRef<"FileMove", 'DateTime'>
    readonly processingUntil: FieldRef<"FileMove", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FileMove findUnique
   */
  export type FileMoveFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter, which FileMove to fetch.
     */
    where: FileMoveWhereUniqueInput
  }

  /**
   * FileMove findUniqueOrThrow
   */
  export type FileMoveFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter, which FileMove to fetch.
     */
    where: FileMoveWhereUniqueInput
  }

  /**
   * FileMove findFirst
   */
  export type FileMoveFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter, which FileMove to fetch.
     */
    where?: FileMoveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileMoves to fetch.
     */
    orderBy?: FileMoveOrderByWithRelationInput | FileMoveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FileMoves.
     */
    cursor?: FileMoveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileMoves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileMoves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FileMoves.
     */
    distinct?: FileMoveScalarFieldEnum | FileMoveScalarFieldEnum[]
  }

  /**
   * FileMove findFirstOrThrow
   */
  export type FileMoveFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter, which FileMove to fetch.
     */
    where?: FileMoveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileMoves to fetch.
     */
    orderBy?: FileMoveOrderByWithRelationInput | FileMoveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FileMoves.
     */
    cursor?: FileMoveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileMoves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileMoves.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FileMoves.
     */
    distinct?: FileMoveScalarFieldEnum | FileMoveScalarFieldEnum[]
  }

  /**
   * FileMove findMany
   */
  export type FileMoveFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter, which FileMoves to fetch.
     */
    where?: FileMoveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FileMoves to fetch.
     */
    orderBy?: FileMoveOrderByWithRelationInput | FileMoveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FileMoves.
     */
    cursor?: FileMoveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FileMoves from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FileMoves.
     */
    skip?: number
    distinct?: FileMoveScalarFieldEnum | FileMoveScalarFieldEnum[]
  }

  /**
   * FileMove create
   */
  export type FileMoveCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * The data needed to create a FileMove.
     */
    data: XOR<FileMoveCreateInput, FileMoveUncheckedCreateInput>
  }

  /**
   * FileMove createMany
   */
  export type FileMoveCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FileMoves.
     */
    data: FileMoveCreateManyInput | FileMoveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FileMove createManyAndReturn
   */
  export type FileMoveCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * The data used to create many FileMoves.
     */
    data: FileMoveCreateManyInput | FileMoveCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FileMove update
   */
  export type FileMoveUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * The data needed to update a FileMove.
     */
    data: XOR<FileMoveUpdateInput, FileMoveUncheckedUpdateInput>
    /**
     * Choose, which FileMove to update.
     */
    where: FileMoveWhereUniqueInput
  }

  /**
   * FileMove updateMany
   */
  export type FileMoveUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FileMoves.
     */
    data: XOR<FileMoveUpdateManyMutationInput, FileMoveUncheckedUpdateManyInput>
    /**
     * Filter which FileMoves to update
     */
    where?: FileMoveWhereInput
    /**
     * Limit how many FileMoves to update.
     */
    limit?: number
  }

  /**
   * FileMove updateManyAndReturn
   */
  export type FileMoveUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * The data used to update FileMoves.
     */
    data: XOR<FileMoveUpdateManyMutationInput, FileMoveUncheckedUpdateManyInput>
    /**
     * Filter which FileMoves to update
     */
    where?: FileMoveWhereInput
    /**
     * Limit how many FileMoves to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FileMove upsert
   */
  export type FileMoveUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * The filter to search for the FileMove to update in case it exists.
     */
    where: FileMoveWhereUniqueInput
    /**
     * In case the FileMove found by the `where` argument doesn't exist, create a new FileMove with this data.
     */
    create: XOR<FileMoveCreateInput, FileMoveUncheckedCreateInput>
    /**
     * In case the FileMove was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FileMoveUpdateInput, FileMoveUncheckedUpdateInput>
  }

  /**
   * FileMove delete
   */
  export type FileMoveDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
    /**
     * Filter which FileMove to delete.
     */
    where: FileMoveWhereUniqueInput
  }

  /**
   * FileMove deleteMany
   */
  export type FileMoveDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FileMoves to delete
     */
    where?: FileMoveWhereInput
    /**
     * Limit how many FileMoves to delete.
     */
    limit?: number
  }

  /**
   * FileMove without action
   */
  export type FileMoveDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FileMove
     */
    select?: FileMoveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FileMove
     */
    omit?: FileMoveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FileMoveInclude<ExtArgs> | null
  }


  /**
   * Model NotificationWindow
   */

  export type AggregateNotificationWindow = {
    _count: NotificationWindowCountAggregateOutputType | null
    _avg: NotificationWindowAvgAggregateOutputType | null
    _sum: NotificationWindowSumAggregateOutputType | null
    _min: NotificationWindowMinAggregateOutputType | null
    _max: NotificationWindowMaxAggregateOutputType | null
  }

  export type NotificationWindowAvgAggregateOutputType = {
    conversationId: number | null
  }

  export type NotificationWindowSumAggregateOutputType = {
    conversationId: number | null
  }

  export type NotificationWindowMinAggregateOutputType = {
    conversationId: number | null
    attemptedAt: Date | null
    sentAt: Date | null
  }

  export type NotificationWindowMaxAggregateOutputType = {
    conversationId: number | null
    attemptedAt: Date | null
    sentAt: Date | null
  }

  export type NotificationWindowCountAggregateOutputType = {
    conversationId: number
    attemptedAt: number
    sentAt: number
    _all: number
  }


  export type NotificationWindowAvgAggregateInputType = {
    conversationId?: true
  }

  export type NotificationWindowSumAggregateInputType = {
    conversationId?: true
  }

  export type NotificationWindowMinAggregateInputType = {
    conversationId?: true
    attemptedAt?: true
    sentAt?: true
  }

  export type NotificationWindowMaxAggregateInputType = {
    conversationId?: true
    attemptedAt?: true
    sentAt?: true
  }

  export type NotificationWindowCountAggregateInputType = {
    conversationId?: true
    attemptedAt?: true
    sentAt?: true
    _all?: true
  }

  export type NotificationWindowAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationWindow to aggregate.
     */
    where?: NotificationWindowWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationWindows to fetch.
     */
    orderBy?: NotificationWindowOrderByWithRelationInput | NotificationWindowOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotificationWindowWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationWindows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationWindows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NotificationWindows
    **/
    _count?: true | NotificationWindowCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotificationWindowAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotificationWindowSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationWindowMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationWindowMaxAggregateInputType
  }

  export type GetNotificationWindowAggregateType<T extends NotificationWindowAggregateArgs> = {
        [P in keyof T & keyof AggregateNotificationWindow]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotificationWindow[P]>
      : GetScalarType<T[P], AggregateNotificationWindow[P]>
  }




  export type NotificationWindowGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWindowWhereInput
    orderBy?: NotificationWindowOrderByWithAggregationInput | NotificationWindowOrderByWithAggregationInput[]
    by: NotificationWindowScalarFieldEnum[] | NotificationWindowScalarFieldEnum
    having?: NotificationWindowScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationWindowCountAggregateInputType | true
    _avg?: NotificationWindowAvgAggregateInputType
    _sum?: NotificationWindowSumAggregateInputType
    _min?: NotificationWindowMinAggregateInputType
    _max?: NotificationWindowMaxAggregateInputType
  }

  export type NotificationWindowGroupByOutputType = {
    conversationId: number
    attemptedAt: Date
    sentAt: Date | null
    _count: NotificationWindowCountAggregateOutputType | null
    _avg: NotificationWindowAvgAggregateOutputType | null
    _sum: NotificationWindowSumAggregateOutputType | null
    _min: NotificationWindowMinAggregateOutputType | null
    _max: NotificationWindowMaxAggregateOutputType | null
  }

  type GetNotificationWindowGroupByPayload<T extends NotificationWindowGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationWindowGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationWindowGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationWindowGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationWindowGroupByOutputType[P]>
        }
      >
    >


  export type NotificationWindowSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    conversationId?: boolean
    attemptedAt?: boolean
    sentAt?: boolean
  }, ExtArgs["result"]["notificationWindow"]>

  export type NotificationWindowSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    conversationId?: boolean
    attemptedAt?: boolean
    sentAt?: boolean
  }, ExtArgs["result"]["notificationWindow"]>

  export type NotificationWindowSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    conversationId?: boolean
    attemptedAt?: boolean
    sentAt?: boolean
  }, ExtArgs["result"]["notificationWindow"]>

  export type NotificationWindowSelectScalar = {
    conversationId?: boolean
    attemptedAt?: boolean
    sentAt?: boolean
  }

  export type NotificationWindowOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"conversationId" | "attemptedAt" | "sentAt", ExtArgs["result"]["notificationWindow"]>

  export type $NotificationWindowPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NotificationWindow"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      conversationId: number
      attemptedAt: Date
      sentAt: Date | null
    }, ExtArgs["result"]["notificationWindow"]>
    composites: {}
  }

  type NotificationWindowGetPayload<S extends boolean | null | undefined | NotificationWindowDefaultArgs> = $Result.GetResult<Prisma.$NotificationWindowPayload, S>

  type NotificationWindowCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotificationWindowFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationWindowCountAggregateInputType | true
    }

  export interface NotificationWindowDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NotificationWindow'], meta: { name: 'NotificationWindow' } }
    /**
     * Find zero or one NotificationWindow that matches the filter.
     * @param {NotificationWindowFindUniqueArgs} args - Arguments to find a NotificationWindow
     * @example
     * // Get one NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationWindowFindUniqueArgs>(args: SelectSubset<T, NotificationWindowFindUniqueArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NotificationWindow that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotificationWindowFindUniqueOrThrowArgs} args - Arguments to find a NotificationWindow
     * @example
     * // Get one NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationWindowFindUniqueOrThrowArgs>(args: SelectSubset<T, NotificationWindowFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotificationWindow that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowFindFirstArgs} args - Arguments to find a NotificationWindow
     * @example
     * // Get one NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationWindowFindFirstArgs>(args?: SelectSubset<T, NotificationWindowFindFirstArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NotificationWindow that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowFindFirstOrThrowArgs} args - Arguments to find a NotificationWindow
     * @example
     * // Get one NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationWindowFindFirstOrThrowArgs>(args?: SelectSubset<T, NotificationWindowFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NotificationWindows that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NotificationWindows
     * const notificationWindows = await prisma.notificationWindow.findMany()
     * 
     * // Get first 10 NotificationWindows
     * const notificationWindows = await prisma.notificationWindow.findMany({ take: 10 })
     * 
     * // Only select the `conversationId`
     * const notificationWindowWithConversationIdOnly = await prisma.notificationWindow.findMany({ select: { conversationId: true } })
     * 
     */
    findMany<T extends NotificationWindowFindManyArgs>(args?: SelectSubset<T, NotificationWindowFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NotificationWindow.
     * @param {NotificationWindowCreateArgs} args - Arguments to create a NotificationWindow.
     * @example
     * // Create one NotificationWindow
     * const NotificationWindow = await prisma.notificationWindow.create({
     *   data: {
     *     // ... data to create a NotificationWindow
     *   }
     * })
     * 
     */
    create<T extends NotificationWindowCreateArgs>(args: SelectSubset<T, NotificationWindowCreateArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NotificationWindows.
     * @param {NotificationWindowCreateManyArgs} args - Arguments to create many NotificationWindows.
     * @example
     * // Create many NotificationWindows
     * const notificationWindow = await prisma.notificationWindow.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotificationWindowCreateManyArgs>(args?: SelectSubset<T, NotificationWindowCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NotificationWindows and returns the data saved in the database.
     * @param {NotificationWindowCreateManyAndReturnArgs} args - Arguments to create many NotificationWindows.
     * @example
     * // Create many NotificationWindows
     * const notificationWindow = await prisma.notificationWindow.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NotificationWindows and only return the `conversationId`
     * const notificationWindowWithConversationIdOnly = await prisma.notificationWindow.createManyAndReturn({
     *   select: { conversationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotificationWindowCreateManyAndReturnArgs>(args?: SelectSubset<T, NotificationWindowCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NotificationWindow.
     * @param {NotificationWindowDeleteArgs} args - Arguments to delete one NotificationWindow.
     * @example
     * // Delete one NotificationWindow
     * const NotificationWindow = await prisma.notificationWindow.delete({
     *   where: {
     *     // ... filter to delete one NotificationWindow
     *   }
     * })
     * 
     */
    delete<T extends NotificationWindowDeleteArgs>(args: SelectSubset<T, NotificationWindowDeleteArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NotificationWindow.
     * @param {NotificationWindowUpdateArgs} args - Arguments to update one NotificationWindow.
     * @example
     * // Update one NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotificationWindowUpdateArgs>(args: SelectSubset<T, NotificationWindowUpdateArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NotificationWindows.
     * @param {NotificationWindowDeleteManyArgs} args - Arguments to filter NotificationWindows to delete.
     * @example
     * // Delete a few NotificationWindows
     * const { count } = await prisma.notificationWindow.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotificationWindowDeleteManyArgs>(args?: SelectSubset<T, NotificationWindowDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotificationWindows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NotificationWindows
     * const notificationWindow = await prisma.notificationWindow.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotificationWindowUpdateManyArgs>(args: SelectSubset<T, NotificationWindowUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NotificationWindows and returns the data updated in the database.
     * @param {NotificationWindowUpdateManyAndReturnArgs} args - Arguments to update many NotificationWindows.
     * @example
     * // Update many NotificationWindows
     * const notificationWindow = await prisma.notificationWindow.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NotificationWindows and only return the `conversationId`
     * const notificationWindowWithConversationIdOnly = await prisma.notificationWindow.updateManyAndReturn({
     *   select: { conversationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NotificationWindowUpdateManyAndReturnArgs>(args: SelectSubset<T, NotificationWindowUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NotificationWindow.
     * @param {NotificationWindowUpsertArgs} args - Arguments to update or create a NotificationWindow.
     * @example
     * // Update or create a NotificationWindow
     * const notificationWindow = await prisma.notificationWindow.upsert({
     *   create: {
     *     // ... data to create a NotificationWindow
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NotificationWindow we want to update
     *   }
     * })
     */
    upsert<T extends NotificationWindowUpsertArgs>(args: SelectSubset<T, NotificationWindowUpsertArgs<ExtArgs>>): Prisma__NotificationWindowClient<$Result.GetResult<Prisma.$NotificationWindowPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NotificationWindows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowCountArgs} args - Arguments to filter NotificationWindows to count.
     * @example
     * // Count the number of NotificationWindows
     * const count = await prisma.notificationWindow.count({
     *   where: {
     *     // ... the filter for the NotificationWindows we want to count
     *   }
     * })
    **/
    count<T extends NotificationWindowCountArgs>(
      args?: Subset<T, NotificationWindowCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationWindowCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NotificationWindow.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotificationWindowAggregateArgs>(args: Subset<T, NotificationWindowAggregateArgs>): Prisma.PrismaPromise<GetNotificationWindowAggregateType<T>>

    /**
     * Group by NotificationWindow.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationWindowGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotificationWindowGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotificationWindowGroupByArgs['orderBy'] }
        : { orderBy?: NotificationWindowGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotificationWindowGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationWindowGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NotificationWindow model
   */
  readonly fields: NotificationWindowFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NotificationWindow.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotificationWindowClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NotificationWindow model
   */
  interface NotificationWindowFieldRefs {
    readonly conversationId: FieldRef<"NotificationWindow", 'Int'>
    readonly attemptedAt: FieldRef<"NotificationWindow", 'DateTime'>
    readonly sentAt: FieldRef<"NotificationWindow", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NotificationWindow findUnique
   */
  export type NotificationWindowFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter, which NotificationWindow to fetch.
     */
    where: NotificationWindowWhereUniqueInput
  }

  /**
   * NotificationWindow findUniqueOrThrow
   */
  export type NotificationWindowFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter, which NotificationWindow to fetch.
     */
    where: NotificationWindowWhereUniqueInput
  }

  /**
   * NotificationWindow findFirst
   */
  export type NotificationWindowFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter, which NotificationWindow to fetch.
     */
    where?: NotificationWindowWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationWindows to fetch.
     */
    orderBy?: NotificationWindowOrderByWithRelationInput | NotificationWindowOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotificationWindows.
     */
    cursor?: NotificationWindowWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationWindows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationWindows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotificationWindows.
     */
    distinct?: NotificationWindowScalarFieldEnum | NotificationWindowScalarFieldEnum[]
  }

  /**
   * NotificationWindow findFirstOrThrow
   */
  export type NotificationWindowFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter, which NotificationWindow to fetch.
     */
    where?: NotificationWindowWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationWindows to fetch.
     */
    orderBy?: NotificationWindowOrderByWithRelationInput | NotificationWindowOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NotificationWindows.
     */
    cursor?: NotificationWindowWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationWindows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationWindows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NotificationWindows.
     */
    distinct?: NotificationWindowScalarFieldEnum | NotificationWindowScalarFieldEnum[]
  }

  /**
   * NotificationWindow findMany
   */
  export type NotificationWindowFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter, which NotificationWindows to fetch.
     */
    where?: NotificationWindowWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NotificationWindows to fetch.
     */
    orderBy?: NotificationWindowOrderByWithRelationInput | NotificationWindowOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NotificationWindows.
     */
    cursor?: NotificationWindowWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NotificationWindows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NotificationWindows.
     */
    skip?: number
    distinct?: NotificationWindowScalarFieldEnum | NotificationWindowScalarFieldEnum[]
  }

  /**
   * NotificationWindow create
   */
  export type NotificationWindowCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * The data needed to create a NotificationWindow.
     */
    data: XOR<NotificationWindowCreateInput, NotificationWindowUncheckedCreateInput>
  }

  /**
   * NotificationWindow createMany
   */
  export type NotificationWindowCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NotificationWindows.
     */
    data: NotificationWindowCreateManyInput | NotificationWindowCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NotificationWindow createManyAndReturn
   */
  export type NotificationWindowCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * The data used to create many NotificationWindows.
     */
    data: NotificationWindowCreateManyInput | NotificationWindowCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NotificationWindow update
   */
  export type NotificationWindowUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * The data needed to update a NotificationWindow.
     */
    data: XOR<NotificationWindowUpdateInput, NotificationWindowUncheckedUpdateInput>
    /**
     * Choose, which NotificationWindow to update.
     */
    where: NotificationWindowWhereUniqueInput
  }

  /**
   * NotificationWindow updateMany
   */
  export type NotificationWindowUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NotificationWindows.
     */
    data: XOR<NotificationWindowUpdateManyMutationInput, NotificationWindowUncheckedUpdateManyInput>
    /**
     * Filter which NotificationWindows to update
     */
    where?: NotificationWindowWhereInput
    /**
     * Limit how many NotificationWindows to update.
     */
    limit?: number
  }

  /**
   * NotificationWindow updateManyAndReturn
   */
  export type NotificationWindowUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * The data used to update NotificationWindows.
     */
    data: XOR<NotificationWindowUpdateManyMutationInput, NotificationWindowUncheckedUpdateManyInput>
    /**
     * Filter which NotificationWindows to update
     */
    where?: NotificationWindowWhereInput
    /**
     * Limit how many NotificationWindows to update.
     */
    limit?: number
  }

  /**
   * NotificationWindow upsert
   */
  export type NotificationWindowUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * The filter to search for the NotificationWindow to update in case it exists.
     */
    where: NotificationWindowWhereUniqueInput
    /**
     * In case the NotificationWindow found by the `where` argument doesn't exist, create a new NotificationWindow with this data.
     */
    create: XOR<NotificationWindowCreateInput, NotificationWindowUncheckedCreateInput>
    /**
     * In case the NotificationWindow was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotificationWindowUpdateInput, NotificationWindowUncheckedUpdateInput>
  }

  /**
   * NotificationWindow delete
   */
  export type NotificationWindowDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
    /**
     * Filter which NotificationWindow to delete.
     */
    where: NotificationWindowWhereUniqueInput
  }

  /**
   * NotificationWindow deleteMany
   */
  export type NotificationWindowDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NotificationWindows to delete
     */
    where?: NotificationWindowWhereInput
    /**
     * Limit how many NotificationWindows to delete.
     */
    limit?: number
  }

  /**
   * NotificationWindow without action
   */
  export type NotificationWindowDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NotificationWindow
     */
    select?: NotificationWindowSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NotificationWindow
     */
    omit?: NotificationWindowOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    name: 'name',
    role: 'role',
    chatEnabled: 'chatEnabled',
    chatwootUserId: 'chatwootUserId',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const FileMoveScalarFieldEnum: {
    id: 'id',
    attachmentId: 'attachmentId',
    conversationId: 'conversationId',
    contactIdentifier: 'contactIdentifier',
    destination: 'destination',
    movedByAdminId: 'movedByAdminId',
    movedAt: 'movedAt',
    archivePath: 'archivePath',
    copiedAt: 'copiedAt',
    noteAttemptedAt: 'noteAttemptedAt',
    notePostedAt: 'notePostedAt',
    processingUntil: 'processingUntil'
  };

  export type FileMoveScalarFieldEnum = (typeof FileMoveScalarFieldEnum)[keyof typeof FileMoveScalarFieldEnum]


  export const NotificationWindowScalarFieldEnum: {
    conversationId: 'conversationId',
    attemptedAt: 'attemptedAt',
    sentAt: 'sentAt'
  };

  export type NotificationWindowScalarFieldEnum = (typeof NotificationWindowScalarFieldEnum)[keyof typeof NotificationWindowScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    chatEnabled?: BoolFilter<"User"> | boolean
    chatwootUserId?: IntNullableFilter<"User"> | number | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    fileMoves?: FileMoveListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    role?: SortOrder
    chatEnabled?: SortOrder
    chatwootUserId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    fileMoves?: FileMoveOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    chatEnabled?: BoolFilter<"User"> | boolean
    chatwootUserId?: IntNullableFilter<"User"> | number | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    fileMoves?: FileMoveListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    role?: SortOrder
    chatEnabled?: SortOrder
    chatwootUserId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    chatEnabled?: BoolWithAggregatesFilter<"User"> | boolean
    chatwootUserId?: IntNullableWithAggregatesFilter<"User"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type FileMoveWhereInput = {
    AND?: FileMoveWhereInput | FileMoveWhereInput[]
    OR?: FileMoveWhereInput[]
    NOT?: FileMoveWhereInput | FileMoveWhereInput[]
    id?: IntFilter<"FileMove"> | number
    attachmentId?: IntFilter<"FileMove"> | number
    conversationId?: IntFilter<"FileMove"> | number
    contactIdentifier?: StringFilter<"FileMove"> | string
    destination?: StringFilter<"FileMove"> | string
    movedByAdminId?: IntFilter<"FileMove"> | number
    movedAt?: DateTimeFilter<"FileMove"> | Date | string
    archivePath?: StringNullableFilter<"FileMove"> | string | null
    copiedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    noteAttemptedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    notePostedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    processingUntil?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    movedByAdmin?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type FileMoveOrderByWithRelationInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    contactIdentifier?: SortOrder
    destination?: SortOrder
    movedByAdminId?: SortOrder
    movedAt?: SortOrder
    archivePath?: SortOrderInput | SortOrder
    copiedAt?: SortOrderInput | SortOrder
    noteAttemptedAt?: SortOrderInput | SortOrder
    notePostedAt?: SortOrderInput | SortOrder
    processingUntil?: SortOrderInput | SortOrder
    movedByAdmin?: UserOrderByWithRelationInput
  }

  export type FileMoveWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    attachmentId_destination?: FileMoveAttachmentIdDestinationCompoundUniqueInput
    AND?: FileMoveWhereInput | FileMoveWhereInput[]
    OR?: FileMoveWhereInput[]
    NOT?: FileMoveWhereInput | FileMoveWhereInput[]
    attachmentId?: IntFilter<"FileMove"> | number
    conversationId?: IntFilter<"FileMove"> | number
    contactIdentifier?: StringFilter<"FileMove"> | string
    destination?: StringFilter<"FileMove"> | string
    movedByAdminId?: IntFilter<"FileMove"> | number
    movedAt?: DateTimeFilter<"FileMove"> | Date | string
    archivePath?: StringNullableFilter<"FileMove"> | string | null
    copiedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    noteAttemptedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    notePostedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    processingUntil?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    movedByAdmin?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "attachmentId_destination">

  export type FileMoveOrderByWithAggregationInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    contactIdentifier?: SortOrder
    destination?: SortOrder
    movedByAdminId?: SortOrder
    movedAt?: SortOrder
    archivePath?: SortOrderInput | SortOrder
    copiedAt?: SortOrderInput | SortOrder
    noteAttemptedAt?: SortOrderInput | SortOrder
    notePostedAt?: SortOrderInput | SortOrder
    processingUntil?: SortOrderInput | SortOrder
    _count?: FileMoveCountOrderByAggregateInput
    _avg?: FileMoveAvgOrderByAggregateInput
    _max?: FileMoveMaxOrderByAggregateInput
    _min?: FileMoveMinOrderByAggregateInput
    _sum?: FileMoveSumOrderByAggregateInput
  }

  export type FileMoveScalarWhereWithAggregatesInput = {
    AND?: FileMoveScalarWhereWithAggregatesInput | FileMoveScalarWhereWithAggregatesInput[]
    OR?: FileMoveScalarWhereWithAggregatesInput[]
    NOT?: FileMoveScalarWhereWithAggregatesInput | FileMoveScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FileMove"> | number
    attachmentId?: IntWithAggregatesFilter<"FileMove"> | number
    conversationId?: IntWithAggregatesFilter<"FileMove"> | number
    contactIdentifier?: StringWithAggregatesFilter<"FileMove"> | string
    destination?: StringWithAggregatesFilter<"FileMove"> | string
    movedByAdminId?: IntWithAggregatesFilter<"FileMove"> | number
    movedAt?: DateTimeWithAggregatesFilter<"FileMove"> | Date | string
    archivePath?: StringNullableWithAggregatesFilter<"FileMove"> | string | null
    copiedAt?: DateTimeNullableWithAggregatesFilter<"FileMove"> | Date | string | null
    noteAttemptedAt?: DateTimeNullableWithAggregatesFilter<"FileMove"> | Date | string | null
    notePostedAt?: DateTimeNullableWithAggregatesFilter<"FileMove"> | Date | string | null
    processingUntil?: DateTimeNullableWithAggregatesFilter<"FileMove"> | Date | string | null
  }

  export type NotificationWindowWhereInput = {
    AND?: NotificationWindowWhereInput | NotificationWindowWhereInput[]
    OR?: NotificationWindowWhereInput[]
    NOT?: NotificationWindowWhereInput | NotificationWindowWhereInput[]
    conversationId?: IntFilter<"NotificationWindow"> | number
    attemptedAt?: DateTimeFilter<"NotificationWindow"> | Date | string
    sentAt?: DateTimeNullableFilter<"NotificationWindow"> | Date | string | null
  }

  export type NotificationWindowOrderByWithRelationInput = {
    conversationId?: SortOrder
    attemptedAt?: SortOrder
    sentAt?: SortOrderInput | SortOrder
  }

  export type NotificationWindowWhereUniqueInput = Prisma.AtLeast<{
    conversationId?: number
    AND?: NotificationWindowWhereInput | NotificationWindowWhereInput[]
    OR?: NotificationWindowWhereInput[]
    NOT?: NotificationWindowWhereInput | NotificationWindowWhereInput[]
    attemptedAt?: DateTimeFilter<"NotificationWindow"> | Date | string
    sentAt?: DateTimeNullableFilter<"NotificationWindow"> | Date | string | null
  }, "conversationId">

  export type NotificationWindowOrderByWithAggregationInput = {
    conversationId?: SortOrder
    attemptedAt?: SortOrder
    sentAt?: SortOrderInput | SortOrder
    _count?: NotificationWindowCountOrderByAggregateInput
    _avg?: NotificationWindowAvgOrderByAggregateInput
    _max?: NotificationWindowMaxOrderByAggregateInput
    _min?: NotificationWindowMinOrderByAggregateInput
    _sum?: NotificationWindowSumOrderByAggregateInput
  }

  export type NotificationWindowScalarWhereWithAggregatesInput = {
    AND?: NotificationWindowScalarWhereWithAggregatesInput | NotificationWindowScalarWhereWithAggregatesInput[]
    OR?: NotificationWindowScalarWhereWithAggregatesInput[]
    NOT?: NotificationWindowScalarWhereWithAggregatesInput | NotificationWindowScalarWhereWithAggregatesInput[]
    conversationId?: IntWithAggregatesFilter<"NotificationWindow"> | number
    attemptedAt?: DateTimeWithAggregatesFilter<"NotificationWindow"> | Date | string
    sentAt?: DateTimeNullableWithAggregatesFilter<"NotificationWindow"> | Date | string | null
  }

  export type UserCreateInput = {
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled?: boolean
    chatwootUserId?: number | null
    createdAt?: Date | string
    fileMoves?: FileMoveCreateNestedManyWithoutMovedByAdminInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled?: boolean
    chatwootUserId?: number | null
    createdAt?: Date | string
    fileMoves?: FileMoveUncheckedCreateNestedManyWithoutMovedByAdminInput
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fileMoves?: FileMoveUpdateManyWithoutMovedByAdminNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fileMoves?: FileMoveUncheckedUpdateManyWithoutMovedByAdminNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled?: boolean
    chatwootUserId?: number | null
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileMoveCreateInput = {
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
    movedByAdmin: UserCreateNestedOneWithoutFileMovesInput
  }

  export type FileMoveUncheckedCreateInput = {
    id?: number
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedByAdminId: number
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
  }

  export type FileMoveUpdateInput = {
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    movedByAdmin?: UserUpdateOneRequiredWithoutFileMovesNestedInput
  }

  export type FileMoveUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedByAdminId?: IntFieldUpdateOperationsInput | number
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FileMoveCreateManyInput = {
    id?: number
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedByAdminId: number
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
  }

  export type FileMoveUpdateManyMutationInput = {
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FileMoveUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedByAdminId?: IntFieldUpdateOperationsInput | number
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationWindowCreateInput = {
    conversationId: number
    attemptedAt: Date | string
    sentAt?: Date | string | null
  }

  export type NotificationWindowUncheckedCreateInput = {
    conversationId: number
    attemptedAt: Date | string
    sentAt?: Date | string | null
  }

  export type NotificationWindowUpdateInput = {
    conversationId?: IntFieldUpdateOperationsInput | number
    attemptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationWindowUncheckedUpdateInput = {
    conversationId?: IntFieldUpdateOperationsInput | number
    attemptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationWindowCreateManyInput = {
    conversationId: number
    attemptedAt: Date | string
    sentAt?: Date | string | null
  }

  export type NotificationWindowUpdateManyMutationInput = {
    conversationId?: IntFieldUpdateOperationsInput | number
    attemptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type NotificationWindowUncheckedUpdateManyInput = {
    conversationId?: IntFieldUpdateOperationsInput | number
    attemptedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type FileMoveListRelationFilter = {
    every?: FileMoveWhereInput
    some?: FileMoveWhereInput
    none?: FileMoveWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type FileMoveOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    role?: SortOrder
    chatEnabled?: SortOrder
    chatwootUserId?: SortOrder
    createdAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    chatwootUserId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    role?: SortOrder
    chatEnabled?: SortOrder
    chatwootUserId?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    role?: SortOrder
    chatEnabled?: SortOrder
    chatwootUserId?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    chatwootUserId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type FileMoveAttachmentIdDestinationCompoundUniqueInput = {
    attachmentId: number
    destination: string
  }

  export type FileMoveCountOrderByAggregateInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    contactIdentifier?: SortOrder
    destination?: SortOrder
    movedByAdminId?: SortOrder
    movedAt?: SortOrder
    archivePath?: SortOrder
    copiedAt?: SortOrder
    noteAttemptedAt?: SortOrder
    notePostedAt?: SortOrder
    processingUntil?: SortOrder
  }

  export type FileMoveAvgOrderByAggregateInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    movedByAdminId?: SortOrder
  }

  export type FileMoveMaxOrderByAggregateInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    contactIdentifier?: SortOrder
    destination?: SortOrder
    movedByAdminId?: SortOrder
    movedAt?: SortOrder
    archivePath?: SortOrder
    copiedAt?: SortOrder
    noteAttemptedAt?: SortOrder
    notePostedAt?: SortOrder
    processingUntil?: SortOrder
  }

  export type FileMoveMinOrderByAggregateInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    contactIdentifier?: SortOrder
    destination?: SortOrder
    movedByAdminId?: SortOrder
    movedAt?: SortOrder
    archivePath?: SortOrder
    copiedAt?: SortOrder
    noteAttemptedAt?: SortOrder
    notePostedAt?: SortOrder
    processingUntil?: SortOrder
  }

  export type FileMoveSumOrderByAggregateInput = {
    id?: SortOrder
    attachmentId?: SortOrder
    conversationId?: SortOrder
    movedByAdminId?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NotificationWindowCountOrderByAggregateInput = {
    conversationId?: SortOrder
    attemptedAt?: SortOrder
    sentAt?: SortOrder
  }

  export type NotificationWindowAvgOrderByAggregateInput = {
    conversationId?: SortOrder
  }

  export type NotificationWindowMaxOrderByAggregateInput = {
    conversationId?: SortOrder
    attemptedAt?: SortOrder
    sentAt?: SortOrder
  }

  export type NotificationWindowMinOrderByAggregateInput = {
    conversationId?: SortOrder
    attemptedAt?: SortOrder
    sentAt?: SortOrder
  }

  export type NotificationWindowSumOrderByAggregateInput = {
    conversationId?: SortOrder
  }

  export type FileMoveCreateNestedManyWithoutMovedByAdminInput = {
    create?: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput> | FileMoveCreateWithoutMovedByAdminInput[] | FileMoveUncheckedCreateWithoutMovedByAdminInput[]
    connectOrCreate?: FileMoveCreateOrConnectWithoutMovedByAdminInput | FileMoveCreateOrConnectWithoutMovedByAdminInput[]
    createMany?: FileMoveCreateManyMovedByAdminInputEnvelope
    connect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
  }

  export type FileMoveUncheckedCreateNestedManyWithoutMovedByAdminInput = {
    create?: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput> | FileMoveCreateWithoutMovedByAdminInput[] | FileMoveUncheckedCreateWithoutMovedByAdminInput[]
    connectOrCreate?: FileMoveCreateOrConnectWithoutMovedByAdminInput | FileMoveCreateOrConnectWithoutMovedByAdminInput[]
    createMany?: FileMoveCreateManyMovedByAdminInputEnvelope
    connect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FileMoveUpdateManyWithoutMovedByAdminNestedInput = {
    create?: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput> | FileMoveCreateWithoutMovedByAdminInput[] | FileMoveUncheckedCreateWithoutMovedByAdminInput[]
    connectOrCreate?: FileMoveCreateOrConnectWithoutMovedByAdminInput | FileMoveCreateOrConnectWithoutMovedByAdminInput[]
    upsert?: FileMoveUpsertWithWhereUniqueWithoutMovedByAdminInput | FileMoveUpsertWithWhereUniqueWithoutMovedByAdminInput[]
    createMany?: FileMoveCreateManyMovedByAdminInputEnvelope
    set?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    disconnect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    delete?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    connect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    update?: FileMoveUpdateWithWhereUniqueWithoutMovedByAdminInput | FileMoveUpdateWithWhereUniqueWithoutMovedByAdminInput[]
    updateMany?: FileMoveUpdateManyWithWhereWithoutMovedByAdminInput | FileMoveUpdateManyWithWhereWithoutMovedByAdminInput[]
    deleteMany?: FileMoveScalarWhereInput | FileMoveScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FileMoveUncheckedUpdateManyWithoutMovedByAdminNestedInput = {
    create?: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput> | FileMoveCreateWithoutMovedByAdminInput[] | FileMoveUncheckedCreateWithoutMovedByAdminInput[]
    connectOrCreate?: FileMoveCreateOrConnectWithoutMovedByAdminInput | FileMoveCreateOrConnectWithoutMovedByAdminInput[]
    upsert?: FileMoveUpsertWithWhereUniqueWithoutMovedByAdminInput | FileMoveUpsertWithWhereUniqueWithoutMovedByAdminInput[]
    createMany?: FileMoveCreateManyMovedByAdminInputEnvelope
    set?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    disconnect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    delete?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    connect?: FileMoveWhereUniqueInput | FileMoveWhereUniqueInput[]
    update?: FileMoveUpdateWithWhereUniqueWithoutMovedByAdminInput | FileMoveUpdateWithWhereUniqueWithoutMovedByAdminInput[]
    updateMany?: FileMoveUpdateManyWithWhereWithoutMovedByAdminInput | FileMoveUpdateManyWithWhereWithoutMovedByAdminInput[]
    deleteMany?: FileMoveScalarWhereInput | FileMoveScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutFileMovesInput = {
    create?: XOR<UserCreateWithoutFileMovesInput, UserUncheckedCreateWithoutFileMovesInput>
    connectOrCreate?: UserCreateOrConnectWithoutFileMovesInput
    connect?: UserWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutFileMovesNestedInput = {
    create?: XOR<UserCreateWithoutFileMovesInput, UserUncheckedCreateWithoutFileMovesInput>
    connectOrCreate?: UserCreateOrConnectWithoutFileMovesInput
    upsert?: UserUpsertWithoutFileMovesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutFileMovesInput, UserUpdateWithoutFileMovesInput>, UserUncheckedUpdateWithoutFileMovesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type FileMoveCreateWithoutMovedByAdminInput = {
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
  }

  export type FileMoveUncheckedCreateWithoutMovedByAdminInput = {
    id?: number
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
  }

  export type FileMoveCreateOrConnectWithoutMovedByAdminInput = {
    where: FileMoveWhereUniqueInput
    create: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput>
  }

  export type FileMoveCreateManyMovedByAdminInputEnvelope = {
    data: FileMoveCreateManyMovedByAdminInput | FileMoveCreateManyMovedByAdminInput[]
    skipDuplicates?: boolean
  }

  export type FileMoveUpsertWithWhereUniqueWithoutMovedByAdminInput = {
    where: FileMoveWhereUniqueInput
    update: XOR<FileMoveUpdateWithoutMovedByAdminInput, FileMoveUncheckedUpdateWithoutMovedByAdminInput>
    create: XOR<FileMoveCreateWithoutMovedByAdminInput, FileMoveUncheckedCreateWithoutMovedByAdminInput>
  }

  export type FileMoveUpdateWithWhereUniqueWithoutMovedByAdminInput = {
    where: FileMoveWhereUniqueInput
    data: XOR<FileMoveUpdateWithoutMovedByAdminInput, FileMoveUncheckedUpdateWithoutMovedByAdminInput>
  }

  export type FileMoveUpdateManyWithWhereWithoutMovedByAdminInput = {
    where: FileMoveScalarWhereInput
    data: XOR<FileMoveUpdateManyMutationInput, FileMoveUncheckedUpdateManyWithoutMovedByAdminInput>
  }

  export type FileMoveScalarWhereInput = {
    AND?: FileMoveScalarWhereInput | FileMoveScalarWhereInput[]
    OR?: FileMoveScalarWhereInput[]
    NOT?: FileMoveScalarWhereInput | FileMoveScalarWhereInput[]
    id?: IntFilter<"FileMove"> | number
    attachmentId?: IntFilter<"FileMove"> | number
    conversationId?: IntFilter<"FileMove"> | number
    contactIdentifier?: StringFilter<"FileMove"> | string
    destination?: StringFilter<"FileMove"> | string
    movedByAdminId?: IntFilter<"FileMove"> | number
    movedAt?: DateTimeFilter<"FileMove"> | Date | string
    archivePath?: StringNullableFilter<"FileMove"> | string | null
    copiedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    noteAttemptedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    notePostedAt?: DateTimeNullableFilter<"FileMove"> | Date | string | null
    processingUntil?: DateTimeNullableFilter<"FileMove"> | Date | string | null
  }

  export type UserCreateWithoutFileMovesInput = {
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled?: boolean
    chatwootUserId?: number | null
    createdAt?: Date | string
  }

  export type UserUncheckedCreateWithoutFileMovesInput = {
    id?: number
    email: string
    passwordHash: string
    name: string
    role: $Enums.UserRole
    chatEnabled?: boolean
    chatwootUserId?: number | null
    createdAt?: Date | string
  }

  export type UserCreateOrConnectWithoutFileMovesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFileMovesInput, UserUncheckedCreateWithoutFileMovesInput>
  }

  export type UserUpsertWithoutFileMovesInput = {
    update: XOR<UserUpdateWithoutFileMovesInput, UserUncheckedUpdateWithoutFileMovesInput>
    create: XOR<UserCreateWithoutFileMovesInput, UserUncheckedCreateWithoutFileMovesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutFileMovesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutFileMovesInput, UserUncheckedUpdateWithoutFileMovesInput>
  }

  export type UserUpdateWithoutFileMovesInput = {
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutFileMovesInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    chatEnabled?: BoolFieldUpdateOperationsInput | boolean
    chatwootUserId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FileMoveCreateManyMovedByAdminInput = {
    id?: number
    attachmentId: number
    conversationId: number
    contactIdentifier: string
    destination: string
    movedAt?: Date | string
    archivePath?: string | null
    copiedAt?: Date | string | null
    noteAttemptedAt?: Date | string | null
    notePostedAt?: Date | string | null
    processingUntil?: Date | string | null
  }

  export type FileMoveUpdateWithoutMovedByAdminInput = {
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FileMoveUncheckedUpdateWithoutMovedByAdminInput = {
    id?: IntFieldUpdateOperationsInput | number
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FileMoveUncheckedUpdateManyWithoutMovedByAdminInput = {
    id?: IntFieldUpdateOperationsInput | number
    attachmentId?: IntFieldUpdateOperationsInput | number
    conversationId?: IntFieldUpdateOperationsInput | number
    contactIdentifier?: StringFieldUpdateOperationsInput | string
    destination?: StringFieldUpdateOperationsInput | string
    movedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivePath?: NullableStringFieldUpdateOperationsInput | string | null
    copiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    noteAttemptedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notePostedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processingUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
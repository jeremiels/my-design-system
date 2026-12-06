/**
 * The files the site writes in JSON, `docs.json` and `editor.json`: a
 * value whose type holds a function, or a class like `RegExp`, doesn't
 * compile, since `JSON.stringify` would drop or empty it.
 */

/** `T` when JSON keeps it as it is, else a type `T` doesn't match. */
export type Json<T> = unknown extends T
  ? T
  : T extends (...args: never[]) => unknown
    ? never
    : T extends object
      ? { [K in keyof T]: Json<T[K]> }
      : T;

/** The JSON of a value whose type JSON keeps. */
export const toJson = <T>(value: T & Json<T>): string => JSON.stringify(value);

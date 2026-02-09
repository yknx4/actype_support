declare global {
  interface Object {
    /**
     * Deeply merges the object with another object.
     * @param other Object to merge in
     */
    deepMerge<T extends Record<string, any>>(other: Partial<T>): T;

    /**
     * recursivley converts all keys to strings.
     */
    deepStringifyKeys(): Record<string, any>;

    /**
     * Recursively converts all keys to symbols.
     */
    deepSymbolizeKeys(): Record<string, any>;

    /**
     * Converts all keys to strings.
     */
    stringifyKeys(): Record<string, any>;

    /**
     * Converts all keys to symbols.
     */
    symbolizeKeys(): Record<string, any>;

    /**
     * Merges the object into another object (reverse of merge).
     * @param other Object to merge into
     */
    reverseMerge<T extends Record<string, any>>(other: Partial<T>): T;

    /**
     * Returns a new object with only the specified keys.
     * @param keys Keys to keep
     */
    slice<T extends Record<string, any>>(keys: (keyof T)[]): Partial<T>;

    /**
     * Returns a new object without the specified keys.
     * @param keys Keys to remove
     */
    except<T extends Record<string, any>>(keys: (keyof T)[]): Partial<T>;

    /**
     * Alias for slice.
     * @param keys Keys to keep
     */
    only<T extends Record<string, any>>(keys: (keyof T)[]): Partial<T>;

    /**
     * Returns array of object values.
     */
    values(): any[];

    /**
     * Returns a new object with null/undefined values removed.
     */
    compact(): Record<string, any>;

    /**
     * Transforms keys and values using a callback.
     * @param callback Transform function
     */
    transform<T extends Record<string, any>, U extends Record<string, any>>(callback: (memo: U, key: string, value: any) => U): U;

    /**
     * Validate that the object only contains specified keys.
     * @param keys Allowed keys
     * @throws Error if unknown key found
     */
    assertValidKeys(...keys: string[]): void;

    /**
     * Returns shallow copy of object.
     */
    toH(): Record<string, any>;

    /**
     * Converts object to query string.
     */
    toQuery(): string;

    /**
     * Safely navigates nested object.
     * @param keys Path keys
     */
    dig(...keys: (string | number)[]): any;

    /**
     * Checks if the object is blank.
     */
    isBlank(): boolean;

    /**
     * Checks if the object is present.
     */
    isPresent(): boolean;

    /**
     * Returns the object itself if it is present, otherwise returns undefined.
     */
    presence(): this | undefined;

    /**
     * Tries to call a method on the object.
     * @param method Method name
     * @param args Arguments
     */
    try(method: string, ...args: any[]): any;

    /**
     * Checks if the object is included in the collection.
     * @param collection Collection to check
     */
    isIn(collection: any[] | Set<any> | Map<any, any> | string): boolean;
  }
}

Object.prototype.deepMerge = function <T extends Record<string, any>>(
  this: T,
  other: Partial<T>
): T {
  const result = { ...this };

  for (const key in other) {
    if (Object.prototype.hasOwnProperty.call(other, key)) {
      const value = other[key];
      if (value && typeof value === "object" && !Array.isArray(value) && result[key] && typeof result[key] === "object") {
        result[key] = (result[key] as Record<string, any>).deepMerge(value);
      } else {
        result[key] = value as T[Extract<keyof T, string>];
      }
    }
  }

  return result;
};

Object.prototype.deepStringifyKeys = function (this: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      const value = this[key];
      const stringKey = String(key);

      if (value && typeof value === "object" && !Array.isArray(value)) {
        result[stringKey] = value.deepStringifyKeys();
      } else {
        result[stringKey] = value;
      }
    }
  }

  return result;
};

Object.prototype.deepSymbolizeKeys = function (this: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      const value = this[key];
      const symKey = Symbol.for(key);

      if (value && typeof value === "object" && !Array.isArray(value)) {
        result[symKey as any] = value.deepSymbolizeKeys();
      } else {
        result[symKey as any] = value;
      }
    }
  }

  return result;
};

Object.prototype.stringifyKeys = function (this: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      result[String(key)] = this[key];
    }
  }

  return result;
};

Object.prototype.symbolizeKeys = function (this: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      result[Symbol.for(key)] = this[key];
    }
  }

  return result;
};

Object.prototype.reverseMerge = function <T extends Record<string, any>>(
  this: Partial<T>,
  other: Partial<T>
): T {
  return { ...other, ...this } as T;
};

Object.prototype.slice = function <T extends Record<string, any>>(
  this: T,
  keys: (keyof T)[]
): Partial<T> {
  const result: Partial<T> = {};

  for (const key of keys) {
    if (key in this) {
      result[key] = this[key];
    }
  }

  return result;
};

Object.prototype.except = function <T extends Record<string, any>>(
  this: T,
  keys: (keyof T)[]
): Partial<T> {
  const result: Partial<T> = { ...this };
  const keySet = new Set(keys);

  for (const key of keySet) {
    delete result[key];
  }

  return result;
};

Object.prototype.only = function <T extends Record<string, any>>(
  this: T,
  keys: (keyof T)[]
): Partial<T> {
  return this.slice(keys);
};

Object.prototype.values = function (this: Record<string, any>): any[] {
  return Object.values(this);
};

Object.prototype.compact = function (this: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      const value = this[key];
      if (value !== null && value !== undefined) {
        result[key] = value;
      }
    }
  }

  return result;
};

Object.prototype.transform = function <T extends Record<string, any>, U extends Record<string, any>>(
  this: T,
  callback: (memo: U, key: string, value: any) => U
): U {
  let memo = {} as U;

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      memo = callback(memo, key, this[key]);
    }
  }

  return memo;
};

Object.prototype.assertValidKeys = function (
  this: Record<string, any>,
  ...keys: string[]
): void {
  const validKeys = new Set(keys);

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key) && !validKeys.has(key)) {
      throw new Error(`Unknown key: ${key}`);
    }
  }
};

Object.prototype.toH = function (this: Record<string, any>): Record<string, any> {
  return { ...this };
};

Object.prototype.toQuery = function (this: Record<string, any>): string {
  const params = new URLSearchParams();

  for (const key in this) {
    if (Object.prototype.hasOwnProperty.call(this, key)) {
      const value = this[key];
      if (value !== null && value !== undefined) {
        params.append(key, String(value));
      }
    }
  }

  return params.toString();
};

Object.prototype.dig = function (this: Record<string, any>, ...keys: (string | number)[]): any {
  let current: any = this;

  for (const key of keys) {
    if (current === null || current === undefined) {
      return undefined;
    }
    current = current[key];
  }

  return current;
};

Object.prototype.isBlank = function (this: any): boolean {
  if (this === null || this === undefined) return true;
  if (typeof this === "string") return this.trim().length === 0;
  if (Array.isArray(this)) return this.length === 0;
  if (this instanceof Map || this instanceof Set) return this.size === 0;
  if (typeof this === "object") return Object.keys(this).length === 0;
  return false;
};

Object.prototype.isPresent = function (this: any): boolean {
  return !this.isBlank();
};

Object.prototype.presence = function (this: any): any {
  return this.isPresent() ? this : undefined;
};

Object.prototype.try = function (this: any, method: string, ...args: any[]): any {
  if (typeof this[method] === "function") {
    return this[method](...args);
  }
  return undefined;
};

Object.prototype.isIn = function (this: any, collection: any[] | Set<any> | Map<any, any> | string): boolean {
  if (Array.isArray(collection) || typeof collection === "string") {
    return collection.includes(this);
  }
  if (collection instanceof Set) {
    return collection.has(this);
  }
  if (collection instanceof Map) {
    return collection.has(this);
  }
  return false;
};

export { };

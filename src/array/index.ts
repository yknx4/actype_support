declare global {
  interface Array<T> {
    /**
     * Returns the first element of the array.
     */
    first(): T | undefined;

    /**
     * Returns the first n elements of the array.
     */
    first(n: number): T[];

    /**
     * Returns the last element of the array.
     */
    last(): T | undefined;

    /**
     * Returns the last n elements of the array.
     */
    last(n: number): T[];

    /**
     * Returns the second element of the array.
     */
    second(): T | undefined;

    /**
     * Returns the third element of the array.
     */
    third(): T | undefined;

    /**
     * Returns the fourth element of the array.
     */
    fourth(): T | undefined;

    /**
     * Returns the fifth element of the array.
     */
    fifth(): T | undefined;

    /**
     * Returns the element at the specified index.
     * @param index Index to retrieve
     */
    at(index: number): T | undefined;

    /**
     * Flattens a nested array.
     * @param depth Depth to flatten (default: Infinity)
     */
    flatten(depth?: number): any[];

    /**
     * Returns array with null/undefined values removed.
     */
    compact(): T[];

    /**
     * Returns unique elements in the array.
     */
    uniq(): T[];

    /**
     * Returns a random element from the array.
     */
    sample(): T | undefined;

    /**
     * Returns n random elements from the array.
     */
    sample(n: number): T[];

    /**
     * Returns a shuffled copy of the array.
     */
    shuffle(): T[];

    /**
     * Returns a reversed copy of the array (unlike native reverse which mutates).
     */
    reverse(): T[];

    /**
     * Groups elements by a key returned by the callback.
     * @param callback Key generation function
     */
    groupBy<K>(callback: (item: T, index: number) => K): Map<K, T[]>;

    /**
     * Indexes elements by a key returned by the callback.
     * @param callback Key generation function
     */
    indexBy<K>(callback: (item: T, index: number) => K): Map<K, T>;

    /**
     * Counts elements, optionally matching a value or predicate.
     * @param item Value or predicate function
     */
    count(item?: T | ((item: T, index: number) => boolean)): number;

    /**
     * Checks if array includes a value.
     * @param item Value to check
     */
    includes(item: T): boolean;

    /**
     * Returns a new array excluding the specified value.
     * @param item Value to exclude
     */
    exclude(item: T): T[];

    /**
     * Sums the elements of the array.
     */
    sum(): number;

    /**
     * Calculates the average of the elements.
     */
    average(): number;

    /**
     * Finds the minimum value.
     */
    min(): number;

    /**
     * Finds the maximum value.
     */
    max(): number;

    /**
     * Extracts a list of property values.
     * @param key Property key to extract
     */
    pluck<K extends keyof T>(key: K): T[K][];

    /**
     * Splits the array into chunks of the specified size.
     * @param size Chunk size
     */
    chunk(size: number): T[][];

    /**
     * Rotates the array by the specified count.
     * @param count Number of positions to rotate
     */
    rotate(count?: number): T[];

    /**
     * Zips the array with other arrays.
     * @param others Arrays to zip with
     */
    zip<U>(...others: U[][]): (T | U)[][];

    /**
     * Transposes rows and columns of an array of arrays.
     */
    transpose(): any[][];

    /**
     * Returns all permutations of length n.
     * @param n Length of permutations
     */
    permutation(n?: number): T[][];

    /**
     * Returns all combinations of length n.
     * @param n Length of combinations
     */
    combination(n?: number): T[][];

    /**
     * Joins the array into a string (alias for join).
     * @param separator Separator string
     */
    joined(separator?: string): string;

    /**
     * Iterates over array and returns self (chainable).
     * @param callback Iterator function
     */
    each(callback: (item: T, index: number) => void): T[];

    /**
     * Iterates over array with index and returns self.
     * @param callback Iterator function
     */
    eachWithIndex(callback: (item: T, index: number) => void): T[];

    // Removed find/findIndex overrides as they are standard

    /**
     * Checks if all elements match predicate (alias for every).
     * @param callback Predicate function
     */
    all(callback?: (item: T, index: number) => boolean): boolean;

    /**
     * Checks if any element matches predicate (alias for some).
     * @param callback Predicate function
     */
    any(callback?: (item: T, index: number) => boolean): boolean;

    /**
     * Checks if no elements match predicate.
     * @param callback Predicate function
     */
    none(callback?: (item: T, index: number) => boolean): boolean;

    /**
     * Checks if exactly one element matches predicate.
     * @param callback Predicate function
     */
    one(callback?: (item: T, index: number) => boolean): boolean;

    /**
     * Checks if array is empty.
     */
    isBlank(): boolean;

    /**
     * Checks if array is not empty.
     */
    isPresent(): boolean;

    /**
     * Checks if array is empty.
     */
    empty(): boolean;

    /**
     * Alias for isBlank.
     */
    blank(): boolean;

    /**
     * Alias for isPresent.
     */
    present(): boolean;

    /**
     * Returns true if the collection has more than one element.
     */
    many(callback?: (item: T, index: number) => boolean): boolean;

    /**
     * Converts the array into a human-readable sentence.
     * @param options separator and last_word_connector
     */
    toSentence(options?: { wordsConnector?: string; lastWordConnector?: string; twoWordsConnector?: string }): string;
  }
}

Array.prototype.first = function <T>(n?: number): any {
  if (n === undefined) {
    return this.length > 0 ? this[0] : undefined;
  }
  return this.slice(0, n);
};

Array.prototype.last = function <T>(n?: number): any {
  if (n === undefined) {
    return this.length > 0 ? this[this.length - 1] : undefined;
  }
  return this.slice(Math.max(0, this.length - n));
};

Array.prototype.second = function <T>(): T | undefined {
  return this.length > 1 ? this[1] : undefined;
};

Array.prototype.third = function <T>(): T | undefined {
  return this.length > 2 ? this[2] : undefined;
};

Array.prototype.fourth = function <T>(): T | undefined {
  return this.length > 3 ? this[3] : undefined;
};

Array.prototype.fifth = function <T>(): T | undefined {
  return this.length > 4 ? this[4] : undefined;
};

Array.prototype.at = function <T>(index: number): T | undefined {
  return this[index];
};

Array.prototype.flatten = function (depth: number = Infinity): any[] {
  const result: any[] = [];

  const flattenHelper = (arr: any[], currentDepth: number) => {
    for (const item of arr) {
      if (Array.isArray(item) && currentDepth > 0) {
        flattenHelper(item, currentDepth - 1);
      } else {
        result.push(item);
      }
    }
  };

  flattenHelper(this, depth);
  return result;
};

Array.prototype.compact = function <T>(): T[] {
  return this.filter((item) => item !== null && item !== undefined);
};

Array.prototype.uniq = function <T>(): T[] {
  return Array.from(new Set(this));
};

Array.prototype.sample = function <T>(n?: number): any {
  if (this.length === 0) return n === undefined ? undefined : [];

  if (n === undefined) {
    return this[Math.floor(Math.random() * this.length)];
  }

  const shuffled = [...this].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, this.length));
};

Array.prototype.shuffle = function <T>(): T[] {
  const result = [...this];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

Array.prototype.reverse = function <T>(): T[] {
  return [...this].reverse();
};

Array.prototype.groupBy = function <T, K>(callback: (item: T, index: number) => K): Map<K, T[]> {
  const map = new Map<K, T[]>();

  this.forEach((item, index) => {
    const key = callback(item, index);
    const group = map.get(key) || [];
    group.push(item);
    map.set(key, group);
  });

  return map;
};

Array.prototype.indexBy = function <T, K>(callback: (item: T, index: number) => K): Map<K, T> {
  const map = new Map<K, T>();

  this.forEach((item, index) => {
    const key = callback(item, index);
    map.set(key, item);
  });

  return map;
};

Array.prototype.count = function <T>(item?: T | ((item: T, index: number) => boolean)): number {
  if (item === undefined) {
    return this.length;
  }

  if (typeof item === "function") {
    return this.filter(item as (item: T, index: number) => boolean).length;
  }

  return this.filter((el) => el === item).length;
};

Array.prototype.includes = function <T>(item: T): boolean {
  return this.indexOf(item) !== -1;
};

Array.prototype.exclude = function <T>(item: T): T[] {
  return this.filter((el) => el !== item);
};

Array.prototype.sum = function (): number {
  return this.reduce((sum, item) => {
    const num = typeof item === "number" ? item : 0;
    return sum + num;
  }, 0);
};

Array.prototype.average = function (): number {
  return this.length > 0 ? this.sum() / this.length : 0;
};

Array.prototype.min = function (): number {
  return Math.min(...this.filter((item) => typeof item === "number" && !isNaN(item)));
};

Array.prototype.max = function (): number {
  return Math.max(...this.filter((item) => typeof item === "number" && !isNaN(item)));
};

Array.prototype.pluck = function <T, K extends keyof T>(key: K): T[K][] {
  return this.map((item) => item[key]);
};

Array.prototype.chunk = function <T>(size: number): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < this.length; i += size) {
    chunks.push(this.slice(i, i + size));
  }

  return chunks;
};

Array.prototype.rotate = function <T>(count: number = 1): T[] {
  if (this.length === 0) return [];

  const rotations = ((count % this.length) + this.length) % this.length;
  return this.slice(rotations).concat(this.slice(0, rotations));
};

Array.prototype.zip = function <T, U>(...others: U[][]): (T | U)[][] {
  const length = Math.max(this.length, ...others.map((arr) => arr.length));
  const result: (T | U)[][] = [];

  for (let i = 0; i < length; i++) {
    const tuple: (T | U)[] = [this[i]];
    for (const other of others) {
      tuple.push(other[i]);
    }
    result.push(tuple);
  }

  return result;
};

Array.prototype.transpose = function <T>(): any[][] {
  if (this.length === 0) return [];

  const length = Array.isArray(this[0]) ? (this[0] as any[]).length : 0;
  const result: any[][] = [];

  for (let i = 0; i < length; i++) {
    const row: any[] = [];
    for (let j = 0; j < this.length; j++) {
      if (Array.isArray(this[j]) && (this[j] as any[])[i] !== undefined) {
        row.push((this[j] as any[])[i]);
      }
    }
    result.push(row);
  }

  return result;
};

Array.prototype.permutation = function <T>(n?: number): T[][] {
  const length = n === undefined ? this.length : n;

  if (length === 0) return [[]];
  if (length === 1) return this.map((item) => [item]);

  const result: T[][] = [];

  for (let i = 0; i < this.length; i++) {
    const current = this[i];
    const remaining = this.slice(0, i).concat(this.slice(i + 1));

    for (const perm of remaining.permutation(length - 1)) {
      result.push([current, ...perm]);
    }
  }

  return result;
};

Array.prototype.combination = function <T>(n?: number): T[][] {
  const length = n === undefined ? this.length : n;

  if (length === 0) return [[]];
  if (length === 1) return this.map((item) => [item]);

  const result: T[][] = [];

  for (let i = 0; i <= this.length - length; i++) {
    const current = this[i];
    const remaining = this.slice(i + 1);

    for (const comb of remaining.combination(length - 1)) {
      result.push([current, ...comb]);
    }
  }

  return result;
};

Array.prototype.joined = function <T>(separator: string = ""): string {
  return this.join(separator);
};

Array.prototype.each = function <T>(callback: (item: T, index: number) => void): T[] {
  this.forEach(callback);
  return this;
};

Array.prototype.eachWithIndex = function <T>(callback: (item: T, index: number) => void): T[] {
  this.forEach(callback);
  return this;
};

// find/findIndex removed

Array.prototype.all = function <T>(callback?: (item: T, index: number) => boolean): boolean {
  if (callback === undefined) {
    return this.every((item) => Boolean(item));
  }
  return this.every(callback);
};

Array.prototype.any = function <T>(callback?: (item: T, index: number) => boolean): boolean {
  if (callback === undefined) {
    return this.some((item) => Boolean(item));
  }
  return this.some(callback);
};

Array.prototype.none = function <T>(callback?: (item: T, index: number) => boolean): boolean {
  if (callback === undefined) {
    return this.every((item) => !Boolean(item));
  }
  return this.every((item, index) => !callback(item, index));
};

Array.prototype.one = function <T>(callback?: (item: T, index: number) => boolean): boolean {
  let count = 0;

  if (callback === undefined) {
    count = this.filter((item) => Boolean(item)).length;
  } else {
    count = this.filter(callback).length;
  }

  return count === 1;
};

Array.prototype.isBlank = function <T>(): boolean {
  return this.length === 0;
};

Array.prototype.isPresent = function <T>(): boolean {
  return this.length > 0;
};

Array.prototype.empty = function <T>(): boolean {
  return this.length === 0;
};

Array.prototype.blank = Array.prototype.isBlank;
Array.prototype.present = Array.prototype.isPresent;

Array.prototype.many = function <T>(callback?: (item: T, index: number) => boolean): boolean {
  if (callback === undefined) {
    return this.length > 1;
  }
  return this.filter(callback).length > 1;
};

Array.prototype.toSentence = function <T>(options?: { wordsConnector?: string; lastWordConnector?: string; twoWordsConnector?: string }): string {
  const { wordsConnector = ", ", lastWordConnector = ", and ", twoWordsConnector = " and " } = options || {};

  if (this.length === 0) return "";
  if (this.length === 1) return String(this[0]);
  if (this.length === 2) return String(this[0]) + twoWordsConnector + String(this[1]);

  return this.slice(0, -1).join(wordsConnector) + lastWordConnector + String(this[this.length - 1]);
};

export { };

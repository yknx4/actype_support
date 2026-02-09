declare global {
  interface Array<T> {
    /**
     * Groups the array by result of the callback.
     * @param callback Function to generate the grouping key
     */
    groupBy<K>(callback: (item: T, index: number) => K): Map<K, T[]>;

    /**
     * Partitions the array into two arrays: one where predicate is true, one where false.
     * @param callback Predicate function
     */
    partition(callback: (item: T, index: number) => boolean): [T[], T[]];

    /**
     * Indexes the array by result of the callback.
     * @param callback Function to generate the index key
     */
    indexBy<K>(callback: (item: T, index: number) => K): Map<K, T>;

    /**
     * Returns the item that gives the minimum value from the callback.
     * @param callback Function to transform item for comparison
     */
    minBy<K extends number | string>(callback: (item: T) => K): T | undefined;

    /**
     * Returns the item that gives the maximum value from the callback.
     * @param callback Function to transform item for comparison
     */
    maxBy<K extends number | string>(callback: (item: T) => K): T | undefined;

    /**
     * Sorts the array by the result of the callback.
     * @param callback Function to generate sort key
     */
    sortBy<K extends number | string>(callback: (item: T) => K): T[];

    /**
     * Sorts the array in reverse order by the result of the callback.
     * @param callback Function to generate sort key
     */
    reverseSortBy<K extends number | string>(callback: (item: T) => K): T[];

    /**
     * Filters the array (alias for filter).
     * @param callback Predicate function
     */
    select(callback: (item: T, index: number) => boolean): T[];

    /**
     * Returns a new array with elements representing the opposite of the callback.
     * @param callback Predicate function
     */
    reject(callback: (item: T, index: number) => boolean): T[];

    /**
     * Maps the array (alias for map).
     * @param callback Transform function
     */
    collect(callback: (item: T, index: number) => any): any[];

    /**
     * Finds the first element meeting the condition (alias for find).
     * @param callback Predicate function
     */
    detect(callback: (item: T, index: number) => boolean): T | undefined;

    /**
     * Sums the result of the callback for each item.
     * @param callback Function to extract number to sum
     */
    sumBy<K extends number>(callback: (item: T) => K): number;

    /**
     * Calculates the average of the result of the callback for each item.
     * @param callback Function to extract number to average
     */
    averageBy<K extends number>(callback: (item: T) => K): number;
  }
}

// Ensure base methods are available if not checking Array.prototype directly for aliases
// Note: groupBy and indexBy are defined in src/array/index.ts, so we don't need to re-implement, just alias if needed.
// But wait, src/array/index.ts ALREADY has groupBy and indexBy.
// The previous file aliased snake_case to camelCase.
// Now we strictly want camelCase.
// Since they are already in Array (via src/array), we might not need to do anything for groupBy/indexBy here if they are identical?
// src/array/index.ts has groupBy returning Map<K, T[]>.
// This file re-declares them.

Array.prototype.partition = function <T>(
  callback: (item: T, index: number) => boolean
): [T[], T[]] {
  const trueArray: T[] = [];
  const falseArray: T[] = [];

  this.forEach((item, index) => {
    if (callback(item, index)) {
      trueArray.push(item);
    } else {
      falseArray.push(item);
    }
  });

  return [trueArray, falseArray];
};

Array.prototype.minBy = function <T, K extends number | string>(
  callback: (item: T) => K
): T | undefined {
  if (this.length === 0) return undefined;

  let minItem = this[0];
  let minValue = callback(minItem);

  for (let i = 1; i < this.length; i++) {
    const value = callback(this[i]);
    if (value < minValue) {
      minValue = value;
      minItem = this[i];
    }
  }

  return minItem;
};

Array.prototype.maxBy = function <T, K extends number | string>(
  callback: (item: T) => K
): T | undefined {
  if (this.length === 0) return undefined;

  let maxItem = this[0];
  let maxValue = callback(maxItem);

  for (let i = 1; i < this.length; i++) {
    const value = callback(this[i]);
    if (value > maxValue) {
      maxValue = value;
      maxItem = this[i];
    }
  }

  return maxItem;
};

Array.prototype.sortBy = function <T, K extends number | string>(
  callback: (item: T) => K
): T[] {
  return [...this].sort((a, b) => {
    const aVal = callback(a);
    const bVal = callback(b);

    if (aVal < bVal) return -1;
    if (aVal > bVal) return 1;
    return 0;
  });
};

Array.prototype.reverseSortBy = function <T, K extends number | string>(
  callback: (item: T) => K
): T[] {
  return [...this].sort((a, b) => {
    const aVal = callback(a);
    const bVal = callback(b);

    if (aVal > bVal) return -1;
    if (aVal < bVal) return 1;
    return 0;
  });
};

Array.prototype.select = function <T>(callback: (item: T, index: number) => boolean): T[] {
  return this.filter(callback);
};

Array.prototype.reject = function <T>(callback: (item: T, index: number) => boolean): T[] {
  return this.filter((item, index) => !callback(item, index));
};

Array.prototype.collect = function <T>(callback: (item: T, index: number) => any): any[] {
  return this.map(callback);
};

Array.prototype.detect = function <T>(callback: (item: T, index: number) => boolean): T | undefined {
  return this.find(callback);
};

Array.prototype.sumBy = function <T, K extends number>(callback: (item: T) => K): number {
  return this.reduce((sum, item) => sum + callback(item), 0);
};

Array.prototype.averageBy = function <T, K extends number>(callback: (item: T) => K): number {
  return this.length > 0 ? this.sumBy(callback) / this.length : 0;
};

export { };

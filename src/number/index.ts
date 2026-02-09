declare global {
  interface Number {
    /**
     * Returns the absolute value of the number.
     */
    abs(): number;

    /**
     * Returns the smallest integer greater than or equal to the number.
     */
    ceil(): number;

    /**
     * Returns the largest integer less than or equal to the number.
     */
    floor(): number;

    /**
     * Rounds the number to the nearest integer or specified number of digits.
     * @param digits Number of decimal digits (default: 0)
     */
    round(digits?: number): number;

    /**
     * Formats the number as currency.
     * @param currency Currency symbol (default: '$')
     */
    toMoney(currency?: string): string;

    /**
     * Clamps the number between min and max values.
     * @param min Minimum value
     * @param max Maximum value
     */
    clamp(min: number, max: number): number;

    /**
     * Returns the ordinal string for the number (e.g. "1st", "2nd").
     */
    ordinalize(): string;

    /**
     * Formats the number in a human-readable way (e.g. "1.2K").
     */
    humanize(): string;

    /**
     * Formats the number as bytes (e.g. "1.2 MB").
     */
    byteSize(): string;

    /**
     * Converts value to kilobytes (assuming value is in KB? No, usually KB -> bytes, or bytes -> KB?).
     * Active Support: 1.kilobyte returns 1024.
     * So this returns value * 1024.
     */
    kilobytes(): number;

    /**
     * Converts value to megabytes.
     */
    megabytes(): number;

    /**
     * Converts value to gigabytes.
     */
    gigabytes(): number;

    /**
     * Converts value to terabytes.
     */
    terabytes(): number;

    /**
     * Checks if number is even.
     */
    even(): boolean;

    /**
     * Checks if number is odd.
     */
    odd(): boolean;

    /**
     * Checks if number is zero.
     */
    zero(): boolean;

    /**
     * Checks if number is greater than zero.
     */
    positive(): boolean;

    /**
     * Checks if number is less than zero.
     */
    negative(): boolean;

    /**
     * Checks if number is non-zero.
     */
    nonzero(): boolean;

    /**
     * Iterates n times (0 to n-1).
     * @param callback Callback function
     */
    times(callback?: (i: number) => void): number[];

    /**
     * Iterates from number up to limit.
     * @param limit Upper limit
     * @param callback Callback function
     */
    upto(limit: number, callback?: (i: number) => void): number[];

    /**
     * Iterates from number down to limit.
     * @param limit Lower limit
     * @param callback Callback function
     */
    downto(limit: number, callback?: (i: number) => void): number[];
  }
}

Number.prototype.abs = function (): number {
  return Math.abs(this.valueOf());
};

Number.prototype.ceil = function (): number {
  return Math.ceil(this.valueOf());
};

Number.prototype.floor = function (): number {
  return Math.floor(this.valueOf());
};

Number.prototype.round = function (digits: number = 0): number {
  const multiplier = Math.pow(10, digits);
  return Math.round(this.valueOf() * multiplier) / multiplier;
};

Number.prototype.toMoney = function (currency: string = "$"): string {
  return `${currency}${this.toFixed(2)}`;
};

Number.prototype.clamp = function (min: number, max: number): number {
  const value = this.valueOf();
  if (value < min) return min;
  if (value > max) return max;
  return value;
};

Number.prototype.ordinalize = function (): string {
  const num = Math.abs(Math.floor(this.valueOf()));
  const lastDigit = num % 10;
  const lastTwoDigits = num % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
    return `${num}th`;
  }

  switch (lastDigit) {
    case 1:
      return `${num}st`;
    case 2:
      return `${num}nd`;
    case 3:
      return `${num}rd`;
    default:
      return `${num}th`;
  }
};

Number.prototype.humanize = function (): string {
  const num = this.valueOf();
  const units = ["", "K", "M", "B", "T"];
  let unitIndex = 0;
  let value = num;

  while (value >= 1000 && unitIndex < units.length - 1) {
    value /= 1000;
    unitIndex++;
  }

  return `${value.toFixed(1).replace(/\.0$/, "")}${units[unitIndex]}`;
};

Number.prototype.byteSize = function (): string {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let bytes = this.valueOf();
  let unitIndex = 0;

  while (bytes >= 1024 && unitIndex < units.length - 1) {
    bytes /= 1024;
    unitIndex++;
  }

  return `${bytes.toFixed(2).replace(/\.?0+$/, "")} ${units[unitIndex]}`;
};

Number.prototype.kilobytes = function (): number {
  return this.valueOf() * 1024;
};

Number.prototype.megabytes = function (): number {
  return this.valueOf() * 1024 * 1024;
};

Number.prototype.gigabytes = function (): number {
  return this.valueOf() * 1024 * 1024 * 1024;
};

Number.prototype.terabytes = function (): number {
  return this.valueOf() * 1024 * 1024 * 1024 * 1024;
};

Number.prototype.even = function (): boolean {
  return this.valueOf() % 2 === 0;
};

Number.prototype.odd = function (): boolean {
  return this.valueOf() % 2 !== 0;
};

Number.prototype.zero = function (): boolean {
  return this.valueOf() === 0;
};

Number.prototype.positive = function (): boolean {
  return this.valueOf() > 0;
};

Number.prototype.negative = function (): boolean {
  return this.valueOf() < 0;
};

Number.prototype.nonzero = function (): boolean {
  return this.valueOf() !== 0;
};

Number.prototype.times = function (callback?: (i: number) => void): number[] {
  const result: number[] = [];
  const num = Math.floor(this.valueOf());

  for (let i = 0; i < num; i++) {
    callback?.(i);
    result.push(i);
  }

  return result;
};

Number.prototype.upto = function (limit: number, callback?: (i: number) => void): number[] {
  const result: number[] = [];
  const start = Math.floor(this.valueOf());
  const end = Math.floor(limit);

  for (let i = start; i <= end; i++) {
    callback?.(i);
    result.push(i);
  }

  return result;
};

Number.prototype.downto = function (limit: number, callback?: (i: number) => void): number[] {
  const result: number[] = [];
  const start = Math.floor(this.valueOf());
  const end = Math.floor(limit);

  for (let i = start; i >= end; i--) {
    callback?.(i);
    result.push(i);
  }

  return result;
};

export { };

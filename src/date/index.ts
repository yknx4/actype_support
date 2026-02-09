declare global {
  interface Date {
    /**
     * Returns a date at the beginning of the day (00:00:00.000).
     */
    beginningOfDay(): Date;

    /**
     * Returns a date at the end of the day (23:59:59.999).
     */
    endOfDay(): Date;

    /**
     * Returns a date at the beginning of the week.
     * @param startDay Day of the week (0=Sunday, default: 0)
     */
    beginningOfWeek(startDay?: number): Date;

    /**
     * Returns a date at the end of the week.
     * @param startDay Day of the week (0=Sunday, default: 0)
     */
    endOfWeek(startDay?: number): Date;

    /**
     * Returns a date at the beginning of the month.
     */
    beginningOfMonth(): Date;

    /**
     * Returns a date at the end of the month.
     */
    endOfMonth(): Date;

    /**
     * Returns a date at the beginning of the quarter.
     */
    beginningOfQuarter(): Date;

    /**
     * Returns a date at the end of the quarter.
     */
    endOfQuarter(): Date;

    /**
     * Returns a date at the beginning of the year.
     */
    beginningOfYear(): Date;

    /**
     * Returns a date at the end of the year.
     */
    endOfYear(): Date;

    /**
     * Returns tomorrow's date.
     */
    tomorrow(): Date;

    /**
     * Returns yesterday's date.
     */
    yesterday(): Date;

    /**
     * Returns date of the next specified day of week.
     * @param day Day index (0=Sunday)
     */
    nextWeek(day?: number): Date;

    /**
     * Returns date of the previous specified day of week.
     * @param day Day index (0=Sunday)
     */
    lastWeek(day?: number): Date;

    /**
     * Returns date one month ahead.
     */
    nextMonth(): Date;

    /**
     * Returns date one month behind.
     */
    lastMonth(): Date;

    /**
     * Returns date one quarter ahead.
     */
    nextQuarter(): Date;

    /**
     * Returns date one quarter behind.
     */
    lastQuarter(): Date;

    /**
     * Returns date one year ahead.
     */
    nextYear(): Date;

    /**
     * Returns date one year behind.
     */
    lastYear(): Date;

    /**
     * Advances the date by specified components.
     * @param options Components to add (years, months, days, etc.)
     */
    advance(options: { years?: number; months?: number; days?: number; hours?: number; minutes?: number; seconds?: number }): Date;

    /**
     * Changes specific components of the date.
     * @param options Components to replace (year, month, day, etc.)
     */
    change(options: { year?: number; month?: number; day?: number; hour?: number; minute?: number; second?: number; millisecond?: number }): Date;

    /**
     * Returns date seconds in the future.
     */
    fromNow(seconds?: number): Date;

    /**
     * Returns date seconds in the past.
     */
    ago(seconds?: number): Date;

    /**
     * Alias for beginningOfDay.
     */
    midnight(): Date;

    /**
     * Returns date at noon (12:00:00).
     */
    noon(): Date;

    /**
     * Seconds since midnight.
     */
    secondsSinceMidnight(): number;

    /**
     * Days since Unix epoch.
     */
    daysSinceEpoch(): number;

    /**
     * Checks if date is in the past.
     */
    isPast(): boolean;

    /**
     * Checks if date is in the future.
     */
    isFuture(): boolean;

    /**
     * Checks if date is today.
     */
    isToday(): boolean;

    /**
     * Checks if date is yesterday.
     */
    isYesterday(): boolean;

    /**
     * Checks if date is tomorrow.
     */
    isTomorrow(): boolean;

    /**
     * Checks if date is in current week.
     */
    isThisWeek(): boolean;

    /**
     * Checks if date is in current month.
     */
    isThisMonth(): boolean;

    /**
     * Checks if date is in current quarter.
     */
    isThisQuarter(): boolean;

    /**
     * Checks if date is in current year.
     */
    isThisYear(): boolean;

    /**
     * Checks if date is weekend.
     */
    isWeekend(): boolean;

    /**
     * Checks if date is weekday.
     */
    isWeekday(): boolean;

    isMonday(): boolean;
    isTuesday(): boolean;
    isWednesday(): boolean;
    isThursday(): boolean;
    isFriday(): boolean;
    isSaturday(): boolean;
    isSunday(): boolean;

    /**
     * Checks if date is between start and end.
     */
    between(start: Date, end: Date): boolean;

    /**
     * Days until other date.
     */
    daysUntil(other: Date): number;

    /**
     * Days since other date.
     */
    daysSince(other: Date): number;

    /**
     * Returns the quarter (1-4).
     */
    quarter(): number;

    /**
     * Quarters elapsed since other date.
     */
    quartersSince(other: Date): number;

    /**
     * ISO week number.
     */
    isoWeek: number;

    /**
     * Days in the month of this date.
     */
    daysInMonth(): number;

    /**
     * Days in the quarter of this date.
     */
    daysInQuarter(): number;

    /**
     * Converts to Temporal object if supported.
     */
    toTemporal(): any;
  }

  namespace Temporal {
    // Types are inferred as any in interface to avoid conflicts
  }

  interface Temporal {
    PlainDate: {
      from(dateString: string | Date): any;
      fromISO8601(dateString: string): any;
      compare(one: any, two: any): number;
    };
    PlainDateTime: {
      from(dateString: string | Date): any;
      fromISO8601(dateString: string): any;
      compare(one: any, two: any): number;
    };
    Duration: {
      from(durationString: string): any;
    };
  }
}

type TemporalPlainDate = any;
type TemporalPlainDateTime = any;

const hasTemporalSupport = (): boolean => {
  try {
    return typeof (globalThis as any).Temporal !== 'undefined' && typeof (globalThis as any).Temporal.PlainDate !== 'undefined';
  } catch {
    return false;
  }
};

Date.prototype.toTemporal = function (): TemporalPlainDateTime {
  if (!hasTemporalSupport()) {
    throw new Error("Temporal API is not supported in this environment");
  }

  const Temporal = (globalThis as any).Temporal;
  return new Temporal.PlainDateTime(
    this.getFullYear(),
    this.getMonth() + 1,
    this.getDate(),
    this.getHours(),
    this.getMinutes(),
    this.getSeconds(),
    this.getMilliseconds()
  );
};

const toDate = (temporal: TemporalPlainDateTime): Date => {
  return new Date(
    temporal.year,
    temporal.month - 1,
    temporal.day,
    temporal.hour,
    temporal.minute,
    temporal.second,
    temporal.millisecond
  );
};

Date.prototype.beginningOfDay = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const startOfDay = temporal.with({
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
    return toDate(startOfDay);
  }

  const date = new Date(this);
  date.setHours(0, 0, 0, 0);
  return date;
};

Date.prototype.endOfDay = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const endOfDay = temporal.with({
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
    return toDate(endOfDay);
  }

  const date = new Date(this);
  date.setHours(23, 59, 59, 999);
  return date;
};

Date.prototype.beginningOfWeek = function (startDay: number = 0): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const dayOfWeek = temporal.dayOfWeek;
    const daysToSubtract = (dayOfWeek - startDay + 7) % 7;
    const startOfWeek = temporal.subtract({ days: daysToSubtract }).with({
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
    return toDate(startOfWeek);
  }

  const date = new Date(this);
  const day = date.getDay();
  const offset = (day - startDay + 7) % 7;
  date.setDate(date.getDate() - offset);
  return date.beginningOfDay();
};

Date.prototype.endOfWeek = function (startDay: number = 0): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const dayOfWeek = temporal.dayOfWeek;
    const daysToAdd = (6 - dayOfWeek + startDay + 7) % 7;
    const endOfWeek = temporal.add({ days: daysToAdd }).with({
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
    return toDate(endOfWeek);
  }

  const date = new Date(this);
  const day = date.getDay();
  const daysUntilEnd = (6 - day + startDay + 7) % 7;
  date.setDate(date.getDate() + daysUntilEnd);
  return date.endOfDay();
};

Date.prototype.beginningOfMonth = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const startOfMonth = temporal.with({
      day: 1,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
    return toDate(startOfMonth);
  }

  const date = new Date(this);
  date.setDate(1);
  return date.beginningOfDay();
};

Date.prototype.endOfMonth = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const nextMonth = temporal.add({ months: 1 }).with({ day: 1 });
    const lastDay = nextMonth.subtract({ days: 1 }).with({
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
    return toDate(lastDay);
  }

  const date = new Date(this);
  date.setMonth(date.getMonth() + 1, 0);
  return date.endOfDay();
};

Date.prototype.beginningOfYear = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const startOfYear = temporal.with({
      month: 1,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
    return toDate(startOfYear);
  }

  const date = new Date(this);
  date.setMonth(0, 1);
  return date.beginningOfDay();
};

Date.prototype.endOfYear = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const endOfYear = temporal.with({
      month: 12,
      day: 31,
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
    return toDate(endOfYear);
  }

  const date = new Date(this);
  date.setMonth(11, 31);
  return date.endOfDay();
};

Date.prototype.tomorrow = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const nextDay = temporal.add({ days: 1 });
    return toDate(nextDay);
  }

  const date = new Date(this);
  date.setDate(date.getDate() + 1);
  return date;
};

Date.prototype.yesterday = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const prevDay = temporal.subtract({ days: 1 });
    return toDate(prevDay);
  }

  const date = new Date(this);
  date.setDate(date.getDate() - 1);
  return date;
};

Date.prototype.advance = function (options: {
  years?: number;
  months?: number;
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const advancedTemporal = temporal.add({
      years: options.years || 0,
      months: options.months || 0,
      days: options.days || 0,
      hours: options.hours || 0,
      minutes: options.minutes || 0,
      seconds: options.seconds || 0
    });
    return toDate(advancedTemporal);
  }

  const date = new Date(this);
  if (options.years) date.setFullYear(date.getFullYear() + options.years);
  if (options.months) date.setMonth(date.getMonth() + options.months);
  if (options.days) date.setDate(date.getDate() + options.days);
  if (options.hours) date.setHours(date.getHours() + options.hours);
  if (options.minutes) date.setMinutes(date.getMinutes() + options.minutes);
  if (options.seconds) date.setSeconds(date.getSeconds() + options.seconds);
  return date;
};

Date.prototype.change = function (options: {
  year?: number;
  month?: number;
  day?: number;
  hour?: number;
  minute?: number;
  second?: number;
  millisecond?: number;
}): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const changedTemporal = temporal.with({
      year: options.year,
      month: options.month,
      day: options.day,
      hour: options.hour,
      minute: options.minute,
      second: options.second,
      millisecond: options.millisecond
    });
    return toDate(changedTemporal);
  }

  const date = new Date(this);
  if (options.year !== undefined) date.setFullYear(options.year);
  if (options.month !== undefined) date.setMonth(options.month - 1);
  if (options.day !== undefined) date.setDate(options.day);
  if (options.hour !== undefined) date.setHours(options.hour);
  if (options.minute !== undefined) date.setMinutes(options.minute);
  if (options.second !== undefined) date.setSeconds(options.second);
  if (options.millisecond !== undefined) date.setMilliseconds(options.millisecond);
  return date;
};

Date.prototype.fromNow = function (seconds: number = 0): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const futureDate = temporal.add({ seconds });
    return toDate(futureDate);
  }

  const date = new Date(this);
  date.setSeconds(date.getSeconds() + seconds);
  return date;
};

Date.prototype.ago = function (seconds: number = 0): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const pastDate = temporal.subtract({ seconds });
    return toDate(pastDate);
  }

  const date = new Date(this);
  date.setSeconds(date.getSeconds() - seconds);
  return date;
};

Date.prototype.midnight = function (): Date {
  return this.beginningOfDay();
};

Date.prototype.noon = function (): Date {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const noonTemporal = temporal.with({
      hour: 12,
      minute: 0,
      second: 0,
      millisecond: 0
    });
    return toDate(noonTemporal);
  }

  const date = new Date(this);
  date.setHours(12, 0, 0, 0);
  return date;
};

Date.prototype.secondsSinceMidnight = function (): number {
  const midnight = this.beginningOfDay();
  return (this.getTime() - midnight.getTime()) / 1000;
};

Date.prototype.daysSinceEpoch = function (): number {
  return Math.floor(this.getTime() / (24 * 60 * 60 * 1000));
};

Date.prototype.isPast = function (): boolean {
  return this < new Date();
};

Date.prototype.isFuture = function (): boolean {
  return this > new Date();
};

Date.prototype.isToday = function (): boolean {
  const today = new Date();
  return (
    this.getDate() === today.getDate() &&
    this.getMonth() === today.getMonth() &&
    this.getFullYear() === today.getFullYear()
  );
};

Date.prototype.isYesterday = function (): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    this.getDate() === yesterday.getDate() &&
    this.getMonth() === yesterday.getMonth() &&
    this.getFullYear() === yesterday.getFullYear()
  );
};

Date.prototype.isTomorrow = function (): boolean {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return (
    this.getDate() === tomorrow.getDate() &&
    this.getMonth() === tomorrow.getMonth() &&
    this.getFullYear() === tomorrow.getFullYear()
  );
};

Date.prototype.isWeekend = function (): boolean {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const dayOfWeek = temporal.dayOfWeek;
    return dayOfWeek === 5 || dayOfWeek === 6;
  }

  const day = this.getDay();
  return day === 0 || day === 6;
};

Date.prototype.isWeekday = function (): boolean {
  return !this.isWeekend();
};

const defineGetter = (prop: any, getter: () => any) => {
  Object.defineProperty(Date.prototype, prop, { get: getter });
};

// Instead of defineGetter which might be tricky with types, strict assignment:

Object.defineProperty(Date.prototype, "isoWeek", {
  get: function (): number {
    if (hasTemporalSupport()) {
      const Temporal = (globalThis as any).Temporal;
      const temporal = this.toTemporal();
      return temporal.weekOfYear;
    }

    const date = new Date(this);
    date.setDate(date.getDate() + 4 - (date.getDay() || 7));
    const yearStart = new Date(date.getFullYear(), 0, 1);
    return Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  },
});

Date.prototype.daysInMonth = function (): number {
  if (hasTemporalSupport()) {
    const Temporal = (globalThis as any).Temporal;
    const temporal = this.toTemporal();
    const nextMonth = temporal.add({ months: 1 }).with({ day: 1 });
    const lastDay = nextMonth.subtract({ days: 1 });
    return lastDay.day;
  }

  return new Date(this.getFullYear(), this.getMonth() + 1, 0).getDate();
};

Date.prototype.beginningOfQuarter = function (): Date {
  const quarter = this.quarter();
  const month = (quarter - 1) * 3;
  const date = new Date(this);
  date.setMonth(month, 1);
  return date.beginningOfDay();
};

Date.prototype.endOfQuarter = function (): Date {
  const quarter = this.quarter();
  const month = quarter * 3;
  const date = new Date(this.getFullYear(), month, 0);
  return date.endOfDay();
};

Date.prototype.nextWeek = function (day: number = 0): Date {
  const date = new Date(this);
  const currentDay = date.getDay();
  const daysAhead = day - currentDay + 7;
  date.setDate(date.getDate() + daysAhead);
  return date.beginningOfDay();
};

Date.prototype.lastWeek = function (day: number = 0): Date {
  const date = new Date(this);
  const currentDay = date.getDay();
  const daysBack = currentDay - day + 7;
  date.setDate(date.getDate() - daysBack);
  return date.beginningOfDay();
};

Date.prototype.nextMonth = function (): Date {
  const date = new Date(this);
  date.setMonth(date.getMonth() + 1);
  return date;
};

Date.prototype.lastMonth = function (): Date {
  const date = new Date(this);
  date.setMonth(date.getMonth() - 1);
  return date;
};

Date.prototype.nextQuarter = function (): Date {
  const date = new Date(this);
  date.setMonth(date.getMonth() + 3);
  return date;
};

Date.prototype.lastQuarter = function (): Date {
  const date = new Date(this);
  date.setMonth(date.getMonth() - 3);
  return date;
};

Date.prototype.nextYear = function (): Date {
  const date = new Date(this);
  date.setFullYear(date.getFullYear() + 1);
  return date;
};

Date.prototype.lastYear = function (): Date {
  const date = new Date(this);
  date.setFullYear(date.getFullYear() - 1);
  return date;
};

Date.prototype.isThisWeek = function (): boolean {
  const today = new Date();
  const weekStart = today.beginningOfWeek();
  const weekEnd = today.endOfWeek();
  return this >= weekStart && this <= weekEnd;
};

Date.prototype.isThisMonth = function (): boolean {
  const today = new Date();
  return this.getMonth() === today.getMonth() && this.getFullYear() === today.getFullYear();
};

Date.prototype.isThisQuarter = function (): boolean {
  const today = new Date();
  return this.quarter() === today.quarter() && this.getFullYear() === today.getFullYear();
};

Date.prototype.isThisYear = function (): boolean {
  const today = new Date();
  return this.getFullYear() === today.getFullYear();
};

Date.prototype.isMonday = function (): boolean {
  return this.getDay() === 1;
};

Date.prototype.isTuesday = function (): boolean {
  return this.getDay() === 2;
};

Date.prototype.isWednesday = function (): boolean {
  return this.getDay() === 3;
};

Date.prototype.isThursday = function (): boolean {
  return this.getDay() === 4;
};

Date.prototype.isFriday = function (): boolean {
  return this.getDay() === 5;
};

Date.prototype.isSaturday = function (): boolean {
  return this.getDay() === 6;
};

Date.prototype.isSunday = function (): boolean {
  return this.getDay() === 0;
};

Date.prototype.between = function (start: Date, end: Date): boolean {
  return this >= start && this <= end;
};

Date.prototype.daysUntil = function (other: Date): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((other.getTime() - this.getTime()) / millisecondsPerDay);
};

Date.prototype.daysSince = function (other: Date): number {
  return other.daysUntil(this);
};

Date.prototype.quarter = function (): number {
  return Math.floor(this.getMonth() / 3) + 1;
};

Date.prototype.quartersSince = function (other: Date): number {
  const thisQ = this.quarter() + this.getFullYear() * 4;
  const otherQ = other.quarter() + other.getFullYear() * 4;
  return thisQ - otherQ;
};

Date.prototype.daysInQuarter = function (): number {
  const quarterStart = this.beginningOfQuarter();
  const quarterEnd = this.endOfQuarter().beginningOfDay();
  return quarterStart.daysUntil(quarterEnd) + 1;
};

export { };

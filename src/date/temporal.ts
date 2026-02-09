type TemporalPlainDate = any;
type TemporalPlainDateTime = any;
type TemporalZonedDateTime = any;
type TemporalDuration = any;

declare global {
  namespace Temporal {
    interface PlainDate {
      beginningOfWeek(startDay?: number): TemporalPlainDate;
      endOfWeek(startDay?: number): TemporalPlainDate;
      beginningOfMonth(): TemporalPlainDate;
      endOfMonth(): TemporalPlainDate;
      beginningOfYear(): TemporalPlainDate;
      endOfYear(): TemporalPlainDate;
      beginningOfQuarter(): TemporalPlainDate;
      endOfQuarter(): TemporalPlainDate;
      tomorrow(): TemporalPlainDate;
      yesterday(): TemporalPlainDate;
      advance(options: { years?: number; months?: number; days?: number }): TemporalPlainDate;
      change(options: { year?: number; month?: number; day?: number }): TemporalPlainDate;
      nextWeek(day?: number): TemporalPlainDate;
      lastWeek(day?: number): TemporalPlainDate;
      nextMonth(): TemporalPlainDate;
      lastMonth(): TemporalPlainDate;
      nextQuarter(): TemporalPlainDate;
      lastQuarter(): TemporalPlainDate;
      nextYear(): TemporalPlainDate;
      lastYear(): TemporalPlainDate;
      isPast(): boolean;
      isFuture(): boolean;
      isToday(): boolean;
      isWeekend(): boolean;
      isWeekday(): boolean;
      isThisWeek(): boolean;
      isThisMonth(): boolean;
      isThisQuarter(): boolean;
      isThisYear(): boolean;
      isMonday(): boolean;
      isTuesday(): boolean;
      isWednesday(): boolean;
      isThursday(): boolean;
      isFriday(): boolean;
      isSaturday(): boolean;
      isSunday(): boolean;
      between(start: TemporalPlainDate, end: TemporalPlainDate): boolean;
      daysUntil(other: TemporalPlainDate): number;
      daysSince(other: TemporalPlainDate): number;
      isoWeek: number;
      daysInMonth(): number;
      daysInQuarter(): number;
      quarter(): number;
      quartersSince(other: TemporalPlainDate): number;
      toDate(): Date;
    }

    interface PlainDateTime {
      beginningOfDay(): TemporalPlainDateTime;
      endOfDay(): TemporalPlainDateTime;
      beginningOfWeek(startDay?: number): TemporalPlainDateTime;
      endOfWeek(startDay?: number): TemporalPlainDateTime;
      beginningOfMonth(): TemporalPlainDateTime;
      endOfMonth(): TemporalPlainDateTime;
      beginningOfYear(): TemporalPlainDateTime;
      endOfYear(): TemporalPlainDateTime;
      beginningOfQuarter(): TemporalPlainDateTime;
      endOfQuarter(): TemporalPlainDateTime;
      tomorrow(): TemporalPlainDateTime;
      yesterday(): TemporalPlainDateTime;
      advance(options: { years?: number; months?: number; days?: number; hours?: number; minutes?: number; seconds?: number }): TemporalPlainDateTime;
      change(options: { year?: number; month?: number; day?: number; hour?: number; minute?: number; second?: number; millisecond?: number }): TemporalPlainDateTime;
      nextWeek(day?: number): TemporalPlainDateTime;
      lastWeek(day?: number): TemporalPlainDateTime;
      nextMonth(): TemporalPlainDateTime;
      lastMonth(): TemporalPlainDateTime;
      nextQuarter(): TemporalPlainDateTime;
      lastQuarter(): TemporalPlainDateTime;
      nextYear(): TemporalPlainDateTime;
      lastYear(): TemporalPlainDateTime;
      fromNow(seconds?: number): TemporalPlainDateTime;
      ago(seconds?: number): TemporalPlainDateTime;
      midnight(): TemporalPlainDateTime;
      noon(): TemporalPlainDateTime;
      secondsSinceMidnight(): number;
      isPast(): boolean;
      isFuture(): boolean;
      isToday(): boolean;
      isWeekend(): boolean;
      isWeekday(): boolean;
      isThisWeek(): boolean;
      isThisMonth(): boolean;
      isThisQuarter(): boolean;
      isThisYear(): boolean;
      isMonday(): boolean;
      isTuesday(): boolean;
      isWednesday(): boolean;
      isThursday(): boolean;
      isFriday(): boolean;
      isSaturday(): boolean;
      isSunday(): boolean;
      between(start: TemporalPlainDateTime, end: TemporalPlainDateTime): boolean;
      daysUntil(other: TemporalPlainDateTime): number;
      daysSince(other: TemporalPlainDateTime): number;
      isoWeek: number;
      daysInMonth(): number;
      daysInQuarter(): number;
      quarter(): number;
      quartersSince(other: TemporalPlainDateTime): number;
      toDate(): Date;
    }
  }
}

const hasTemporalSupport = (): boolean => {
  try {
    return typeof (globalThis as any).Temporal !== 'undefined' && 
           typeof (globalThis as any).Temporal.PlainDate !== 'undefined' &&
           typeof (globalThis as any).Temporal.PlainDateTime !== 'undefined';
  } catch {
    return false;
  }
};

if (hasTemporalSupport()) {
  const Temporal = (globalThis as any).Temporal;

  const createTemporal = (obj: any, methodName: string, methodImpl: Function) => {
    Object.defineProperty(obj.prototype, methodName, {
      value: methodImpl,
      writable: true,
      enumerable: false,
      configurable: true
    });
  };

  const tempToDate = (temporal: TemporalPlainDate | TemporalPlainDateTime): Date => {
    if (!temporal) return new Date();
    const year = temporal.year;
    const month = temporal.month || 1;
    const day = temporal.day || 1;
    const hour = temporal.hour || 0;
    const minute = temporal.minute || 0;
    const second = temporal.second || 0;
    const millisecond = temporal.millisecond || 0;
    return new Date(year, month - 1, day, hour, minute, second, millisecond);
  };

  // PlainDate implementations
  createTemporal(Temporal.PlainDate, 'beginningOfWeek', function(this: TemporalPlainDate, startDay: number = 0): TemporalPlainDate {
    const dayOfWeek = this.dayOfWeek;
    const daysToSubtract = (dayOfWeek - startDay + 7) % 7;
    return this.subtract({ days: daysToSubtract });
  });

  createTemporal(Temporal.PlainDate, 'endOfWeek', function(this: TemporalPlainDate, startDay: number = 0): TemporalPlainDate {
    const dayOfWeek = this.dayOfWeek;
    const daysToAdd = (6 - dayOfWeek + startDay + 7) % 7;
    return this.add({ days: daysToAdd });
  });

  createTemporal(Temporal.PlainDate, 'beginningOfMonth', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.with({ day: 1 });
  });

  createTemporal(Temporal.PlainDate, 'endOfMonth', function(this: TemporalPlainDate): TemporalPlainDate {
    const nextMonth = this.add({ months: 1 }).with({ day: 1 });
    return nextMonth.subtract({ days: 1 });
  });

  createTemporal(Temporal.PlainDate, 'beginningOfYear', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.with({ month: 1, day: 1 });
  });

  createTemporal(Temporal.PlainDate, 'endOfYear', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.with({ month: 12, day: 31 });
  });

  createTemporal(Temporal.PlainDate, 'tomorrow', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.add({ days: 1 });
  });

  createTemporal(Temporal.PlainDate, 'yesterday', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.subtract({ days: 1 });
  });

  createTemporal(Temporal.PlainDate, 'advance', function(
    this: TemporalPlainDate,
    options: { years?: number; months?: number; days?: number }
  ): TemporalPlainDate {
    return this.add({
      years: options.years || 0,
      months: options.months || 0,
      days: options.days || 0
    });
  });

  createTemporal(Temporal.PlainDate, 'change', function(
    this: TemporalPlainDate,
    options: { year?: number; month?: number; day?: number }
  ): TemporalPlainDate {
    return this.with({
      year: options.year,
      month: options.month,
      day: options.day
    });
  });

  createTemporal(Temporal.PlainDate, 'isPast', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return Temporal.PlainDate.compare(this, today) < 0;
  });

  createTemporal(Temporal.PlainDate, 'isFuture', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return Temporal.PlainDate.compare(this, today) > 0;
  });

  createTemporal(Temporal.PlainDate, 'isToday', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return Temporal.PlainDate.compare(this, today) === 0;
  });

  createTemporal(Temporal.PlainDate, 'isWeekend', function(this: TemporalPlainDate): boolean {
    const dayOfWeek = this.dayOfWeek;
    return dayOfWeek === 5 || dayOfWeek === 6;
  });

  createTemporal(Temporal.PlainDate, 'isWeekday', function(this: TemporalPlainDate): boolean {
    return !this.isWeekend();
  });

  Object.defineProperty(Temporal.PlainDate.prototype, 'isoWeek', {
    get: function(this: TemporalPlainDate): number {
      return this.weekOfYear;
    }
  });

  createTemporal(Temporal.PlainDate, 'daysInMonth', function(this: TemporalPlainDate): number {
    const nextMonth = this.add({ months: 1 }).with({ day: 1 });
    const lastDay = nextMonth.subtract({ days: 1 });
    return lastDay.day;
  });

  createTemporal(Temporal.PlainDate, 'beginningOfQuarter', function(this: TemporalPlainDate): TemporalPlainDate {
    const quarter = this.quarter();
    const month = (quarter - 1) * 3 + 1;
    return this.with({ month, day: 1 });
  });

  createTemporal(Temporal.PlainDate, 'endOfQuarter', function(this: TemporalPlainDate): TemporalPlainDate {
    const quarter = this.quarter();
    const month = quarter * 3;
    const year = this.year + (month > 12 ? 1 : 0);
    const adjustedMonth = month <= 12 ? month : month - 12;
    const nextMonth = this.with({ year, month: adjustedMonth, day: 1 }).add({ months: 1 });
    return nextMonth.subtract({ days: 1 });
  });

  createTemporal(Temporal.PlainDate, 'nextWeek', function(this: TemporalPlainDate, day: number = 0): TemporalPlainDate {
    const currentDay = this.dayOfWeek;
    const daysAhead = day - currentDay + 7;
    return this.add({ days: daysAhead });
  });

  createTemporal(Temporal.PlainDate, 'lastWeek', function(this: TemporalPlainDate, day: number = 0): TemporalPlainDate {
    const currentDay = this.dayOfWeek;
    const daysBack = currentDay - day + 7;
    return this.subtract({ days: daysBack });
  });

  createTemporal(Temporal.PlainDate, 'nextMonth', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.add({ months: 1 });
  });

  createTemporal(Temporal.PlainDate, 'lastMonth', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.subtract({ months: 1 });
  });

  createTemporal(Temporal.PlainDate, 'nextQuarter', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.add({ months: 3 });
  });

  createTemporal(Temporal.PlainDate, 'lastQuarter', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.subtract({ months: 3 });
  });

  createTemporal(Temporal.PlainDate, 'nextYear', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.add({ years: 1 });
  });

  createTemporal(Temporal.PlainDate, 'lastYear', function(this: TemporalPlainDate): TemporalPlainDate {
    return this.subtract({ years: 1 });
  });

  createTemporal(Temporal.PlainDate, 'isThisWeek', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    const weekStart = today.beginningOfWeek();
    const weekEnd = today.endOfWeek();
    return Temporal.PlainDate.compare(this, weekStart) >= 0 && Temporal.PlainDate.compare(this, weekEnd) <= 0;
  });

  createTemporal(Temporal.PlainDate, 'isThisMonth', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.month === today.month && this.year === today.year;
  });

  createTemporal(Temporal.PlainDate, 'isThisQuarter', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.quarter() === today.quarter() && this.year === today.year;
  });

  createTemporal(Temporal.PlainDate, 'isThisYear', function(this: TemporalPlainDate): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.year === today.year;
  });

  createTemporal(Temporal.PlainDate, 'isMonday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 1;
  });

  createTemporal(Temporal.PlainDate, 'isTuesday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 2;
  });

  createTemporal(Temporal.PlainDate, 'isWednesday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 3;
  });

  createTemporal(Temporal.PlainDate, 'isThursday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 4;
  });

  createTemporal(Temporal.PlainDate, 'isFriday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 5;
  });

  createTemporal(Temporal.PlainDate, 'isSaturday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 6;
  });

  createTemporal(Temporal.PlainDate, 'isSunday', function(this: TemporalPlainDate): boolean {
    return this.dayOfWeek === 7;
  });

  createTemporal(Temporal.PlainDate, 'between', function(this: TemporalPlainDate, start: TemporalPlainDate, end: TemporalPlainDate): boolean {
    return Temporal.PlainDate.compare(this, start) >= 0 && Temporal.PlainDate.compare(this, end) <= 0;
  });

  createTemporal(Temporal.PlainDate, 'daysUntil', function(this: TemporalPlainDate, other: TemporalPlainDate): number {
    const duration = other.since(this);
    return duration.days;
  });

  createTemporal(Temporal.PlainDate, 'daysSince', function(this: TemporalPlainDate, other: TemporalPlainDate): number {
    return other.daysUntil(this);
  });

  createTemporal(Temporal.PlainDate, 'quarter', function(this: TemporalPlainDate): number {
    return Math.floor((this.month - 1) / 3) + 1;
  });

  createTemporal(Temporal.PlainDate, 'quartersSince', function(this: TemporalPlainDate, other: TemporalPlainDate): number {
    const thisQ = this.quarter() + this.year * 4;
    const otherQ = other.quarter() + other.year * 4;
    return thisQ - otherQ;
  });

  createTemporal(Temporal.PlainDate, 'daysInQuarter', function(this: TemporalPlainDate): number {
    const quarterStart = this.beginningOfQuarter();
    const quarterEnd = this.endOfQuarter();
    const duration = quarterEnd.since(quarterStart);
    return duration.days + 1;
  });

  createTemporal(Temporal.PlainDate, 'toDate', function(this: TemporalPlainDate): Date {
    return tempToDate(this);
  });

  // PlainDateTime implementations
  createTemporal(Temporal.PlainDateTime, 'beginningOfDay', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({ hour: 0, minute: 0, second: 0, millisecond: 0 });
  });

  createTemporal(Temporal.PlainDateTime, 'endOfDay', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({ hour: 23, minute: 59, second: 59, millisecond: 999 });
  });

  createTemporal(Temporal.PlainDateTime, 'beginningOfWeek', function(this: TemporalPlainDateTime, startDay: number = 0): TemporalPlainDateTime {
    const dayOfWeek = this.dayOfWeek;
    const daysToSubtract = (dayOfWeek - startDay + 7) % 7;
    return this.subtract({ days: daysToSubtract }).with({
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
  });

  createTemporal(Temporal.PlainDateTime, 'endOfWeek', function(this: TemporalPlainDateTime, startDay: number = 0): TemporalPlainDateTime {
    const dayOfWeek = this.dayOfWeek;
    const daysToAdd = (6 - dayOfWeek + startDay + 7) % 7;
    return this.add({ days: daysToAdd }).with({
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
  });

  createTemporal(Temporal.PlainDateTime, 'beginningOfMonth', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({
      day: 1,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
  });

  createTemporal(Temporal.PlainDateTime, 'endOfMonth', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    const nextMonth = this.add({ months: 1 }).with({ day: 1 });
    const lastDay = nextMonth.subtract({ days: 1 }).with({
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
    return lastDay;
  });

  createTemporal(Temporal.PlainDateTime, 'beginningOfYear', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({
      month: 1,
      day: 1,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    });
  });

  createTemporal(Temporal.PlainDateTime, 'endOfYear', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({
      month: 12,
      day: 31,
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999
    });
  });

  createTemporal(Temporal.PlainDateTime, 'tomorrow', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.add({ days: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'yesterday', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.subtract({ days: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'advance', function(
    this: TemporalPlainDateTime,
    options: { years?: number; months?: number; days?: number; hours?: number; minutes?: number; seconds?: number }
  ): TemporalPlainDateTime {
    return this.add({
      years: options.years || 0,
      months: options.months || 0,
      days: options.days || 0,
      hours: options.hours || 0,
      minutes: options.minutes || 0,
      seconds: options.seconds || 0
    });
  });

  createTemporal(Temporal.PlainDateTime, 'change', function(
    this: TemporalPlainDateTime,
    options: { year?: number; month?: number; day?: number; hour?: number; minute?: number; second?: number; millisecond?: number }
  ): TemporalPlainDateTime {
    return this.with({
      year: options.year,
      month: options.month,
      day: options.day,
      hour: options.hour,
      minute: options.minute,
      second: options.second,
      millisecond: options.millisecond
    });
  });

  createTemporal(Temporal.PlainDateTime, 'fromNow', function(this: TemporalPlainDateTime, seconds: number = 0): TemporalPlainDateTime {
    return this.add({ seconds });
  });

  createTemporal(Temporal.PlainDateTime, 'ago', function(this: TemporalPlainDateTime, seconds: number = 0): TemporalPlainDateTime {
    return this.subtract({ seconds });
  });

  createTemporal(Temporal.PlainDateTime, 'midnight', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.beginningOfDay();
  });

  createTemporal(Temporal.PlainDateTime, 'noon', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.with({ hour: 12, minute: 0, second: 0, millisecond: 0 });
  });

  createTemporal(Temporal.PlainDateTime, 'secondsSinceMidnight', function(this: TemporalPlainDateTime): number {
    const midnight = this.beginningOfDay();
    const seconds = this.hour * 3600 + this.minute * 60 + this.second;
    return seconds + this.millisecond / 1000;
  });

  createTemporal(Temporal.PlainDateTime, 'isPast', function(this: TemporalPlainDateTime): boolean {
    const now = Temporal.PlainDateTime.from(new Date().toISOString().replace('Z', ''));
    return Temporal.PlainDateTime.compare(this, now) < 0;
  });

  createTemporal(Temporal.PlainDateTime, 'isFuture', function(this: TemporalPlainDateTime): boolean {
    const now = Temporal.PlainDateTime.from(new Date().toISOString().replace('Z', ''));
    return Temporal.PlainDateTime.compare(this, now) > 0;
  });

  createTemporal(Temporal.PlainDateTime, 'isToday', function(this: TemporalPlainDateTime): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return Temporal.PlainDate.compare(this.toPlainDate(), today) === 0;
  });

  createTemporal(Temporal.PlainDateTime, 'isWeekend', function(this: TemporalPlainDateTime): boolean {
    const dayOfWeek = this.dayOfWeek;
    return dayOfWeek === 5 || dayOfWeek === 6;
  });

  createTemporal(Temporal.PlainDateTime, 'isWeekday', function(this: TemporalPlainDateTime): boolean {
    return !this.isWeekend();
  });

  Object.defineProperty(Temporal.PlainDateTime.prototype, 'isoWeek', {
    get: function(this: TemporalPlainDateTime): number {
      return this.weekOfYear;
    }
  });

  createTemporal(Temporal.PlainDateTime, 'daysInMonth', function(this: TemporalPlainDateTime): number {
    const nextMonth = this.add({ months: 1 }).with({ day: 1 });
    const lastDay = nextMonth.subtract({ days: 1 });
    return lastDay.day;
  });

  createTemporal(Temporal.PlainDateTime, 'beginningOfQuarter', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    const quarter = this.quarter();
    const month = (quarter - 1) * 3 + 1;
    return this.with({ month, day: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'endOfQuarter', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    const quarter = this.quarter();
    const month = quarter * 3;
    const year = this.year + (month > 12 ? 1 : 0);
    const adjustedMonth = month <= 12 ? month : month - 12;
    const nextMonth = this.with({ year, month: adjustedMonth, day: 1 }).add({ months: 1 });
    return nextMonth.subtract({ days: 1 }).endOfDay();
  });

  createTemporal(Temporal.PlainDateTime, 'nextWeek', function(this: TemporalPlainDateTime, day: number = 0): TemporalPlainDateTime {
    const currentDay = this.dayOfWeek;
    const daysAhead = day - currentDay + 7;
    return this.add({ days: daysAhead }).beginningOfDay();
  });

  createTemporal(Temporal.PlainDateTime, 'lastWeek', function(this: TemporalPlainDateTime, day: number = 0): TemporalPlainDateTime {
    const currentDay = this.dayOfWeek;
    const daysBack = currentDay - day + 7;
    return this.subtract({ days: daysBack }).beginningOfDay();
  });

  createTemporal(Temporal.PlainDateTime, 'nextMonth', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.add({ months: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'lastMonth', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.subtract({ months: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'nextQuarter', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.add({ months: 3 });
  });

  createTemporal(Temporal.PlainDateTime, 'lastQuarter', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.subtract({ months: 3 });
  });

  createTemporal(Temporal.PlainDateTime, 'nextYear', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.add({ years: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'lastYear', function(this: TemporalPlainDateTime): TemporalPlainDateTime {
    return this.subtract({ years: 1 });
  });

  createTemporal(Temporal.PlainDateTime, 'isThisWeek', function(this: TemporalPlainDateTime): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    const weekStart = today.beginningOfWeek();
    const weekEnd = today.endOfWeek();
    const thisDate = this.toPlainDate();
    return Temporal.PlainDate.compare(thisDate, weekStart) >= 0 && Temporal.PlainDate.compare(thisDate, weekEnd) <= 0;
  });

  createTemporal(Temporal.PlainDateTime, 'isThisMonth', function(this: TemporalPlainDateTime): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.month === today.month && this.year === today.year;
  });

  createTemporal(Temporal.PlainDateTime, 'isThisQuarter', function(this: TemporalPlainDateTime): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.quarter() === today.quarter() && this.year === today.year;
  });

  createTemporal(Temporal.PlainDateTime, 'isThisYear', function(this: TemporalPlainDateTime): boolean {
    const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);
    return this.year === today.year;
  });

  createTemporal(Temporal.PlainDateTime, 'isMonday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 1;
  });

  createTemporal(Temporal.PlainDateTime, 'isTuesday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 2;
  });

  createTemporal(Temporal.PlainDateTime, 'isWednesday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 3;
  });

  createTemporal(Temporal.PlainDateTime, 'isThursday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 4;
  });

  createTemporal(Temporal.PlainDateTime, 'isFriday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 5;
  });

  createTemporal(Temporal.PlainDateTime, 'isSaturday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 6;
  });

  createTemporal(Temporal.PlainDateTime, 'isSunday', function(this: TemporalPlainDateTime): boolean {
    return this.dayOfWeek === 7;
  });

  createTemporal(Temporal.PlainDateTime, 'between', function(this: TemporalPlainDateTime, start: TemporalPlainDateTime, end: TemporalPlainDateTime): boolean {
    return Temporal.PlainDateTime.compare(this, start) >= 0 && Temporal.PlainDateTime.compare(this, end) <= 0;
  });

  createTemporal(Temporal.PlainDateTime, 'daysUntil', function(this: TemporalPlainDateTime, other: TemporalPlainDateTime): number {
    const duration = other.since(this);
    return duration.days;
  });

  createTemporal(Temporal.PlainDateTime, 'daysSince', function(this: TemporalPlainDateTime, other: TemporalPlainDateTime): number {
    return other.daysUntil(this);
  });

  createTemporal(Temporal.PlainDateTime, 'quarter', function(this: TemporalPlainDateTime): number {
    return Math.floor((this.month - 1) / 3) + 1;
  });

  createTemporal(Temporal.PlainDateTime, 'quartersSince', function(this: TemporalPlainDateTime, other: TemporalPlainDateTime): number {
    const thisQ = this.quarter() + this.year * 4;
    const otherQ = other.quarter() + other.year * 4;
    return thisQ - otherQ;
  });

  createTemporal(Temporal.PlainDateTime, 'daysInQuarter', function(this: TemporalPlainDateTime): number {
    const quarterStart = this.beginningOfQuarter();
    const quarterEnd = this.endOfQuarter();
    const duration = quarterEnd.since(quarterStart);
    return duration.days + 1;
  });

  createTemporal(Temporal.PlainDateTime, 'toDate', function(this: TemporalPlainDateTime): Date {
    return tempToDate(this);
  });
}

export {};

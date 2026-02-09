import { describe, it, expect } from "bun:test";
import "../index";

describe("Date Extensions", () => {
  describe("beginningOfDay", () => {
    it("should return start of day", () => {
      const date = new Date("2024-01-15T14:30:45");
      const result = date.beginningOfDay();
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });
  });

  describe("endOfDay", () => {
    it("should return end of day", () => {
      const date = new Date("2024-01-15T14:30:45");
      const result = date.endOfDay();
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });
  });

  describe("tomorrow", () => {
    it("should return next day", () => {
      const date = new Date("2024-01-15");
      const tomorrow = date.tomorrow();
      expect(tomorrow.getDate()).toBe(16);
      expect(tomorrow.getMonth()).toBe(0);
      expect(tomorrow.getFullYear()).toBe(2024);
    });
  });

  describe("yesterday", () => {
    it("should return previous day", () => {
      const date = new Date("2024-01-15");
      const yesterday = date.yesterday();
      expect(yesterday.getDate()).toBe(14);
      expect(yesterday.getMonth()).toBe(0);
      expect(yesterday.getFullYear()).toBe(2024);
    });
  });

  describe("advance", () => {
    it("should advance date by days", () => {
      const date = new Date("2024-01-15");
      const advanced = date.advance({ days: 5 });
      expect(advanced.getDate()).toBe(20);
    });

    it("should advance by months", () => {
      const date = new Date("2024-01-15");
      const advanced = date.advance({ months: 2 });
      expect(advanced.getMonth()).toBe(2);
    });

    it("should advance by years", () => {
      const date = new Date("2024-01-15");
      const advanced = date.advance({ years: 1 });
      expect(advanced.getFullYear()).toBe(2025);
    });

    it("should advance by multiple units", () => {
      const date = new Date("2024-01-15T10:30:00");
      const advanced = date.advance({ days: 1, hours: 5, minutes: 30 });
      expect(advanced.getDate()).toBe(16);
      expect(advanced.getHours()).toBe(16);
      expect(advanced.getMinutes()).toBe(0);
    });
  });

  describe("change", () => {
    it("should change date components", () => {
      const date = new Date("2024-01-15T14:30:45");
      const changed = date.change({ day: 20, hour: 9, minute: 0 });
      expect(changed.getDate()).toBe(20);
      expect(changed.getHours()).toBe(9);
      expect(changed.getMinutes()).toBe(0);
    });
  });

  describe("midnight", () => {
    it("should return midnight", () => {
      const date = new Date("2024-01-15T14:30:45");
      const midnight = date.midnight();
      expect(midnight.getHours()).toBe(0);
      expect(midnight.getMinutes()).toBe(0);
      expect(midnight.getSeconds()).toBe(0);
    });
  });

  describe("noon", () => {
    it("should return noon", () => {
      const date = new Date("2024-01-15T14:30:45");
      const noon = date.noon();
      expect(noon.getHours()).toBe(12);
      expect(noon.getMinutes()).toBe(0);
      expect(noon.getSeconds()).toBe(0);
    });
  });

  describe("isToday", () => {
    it("should detect today", () => {
      const today = new Date();
      expect(today.isToday()).toBe(true);

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(yesterday.isToday()).toBe(false);
    });
  });

  describe("isPast", () => {
    it("should detect past dates", () => {
      const past = new Date();
      past.setDate(past.getDate() - 1);
      expect(past.isPast()).toBe(true);

      const future = new Date();
      future.setDate(future.getDate() + 1);
      expect(future.isPast()).toBe(false);
    });
  });

  describe("isFuture", () => {
    it("should detect future dates", () => {
      const future = new Date();
      future.setDate(future.getDate() + 1);
      expect(future.isFuture()).toBe(true);

      const past = new Date();
      past.setDate(past.getDate() - 1);
      expect(past.isFuture()).toBe(false);
    });
  });

  describe("isWeekend", () => {
    it("should detect weekend", () => {
      const saturday = new Date("2024-01-20"); // Saturday
      expect(saturday.isWeekend()).toBe(true);

      const monday = new Date("2024-01-22"); // Monday
      expect(monday.isWeekend()).toBe(false);
    });
  });

  describe("isWeekday", () => {
    it("should detect weekday", () => {
      const monday = new Date("2024-01-22"); // Monday
      expect(monday.isWeekday()).toBe(true);

      const saturday = new Date("2024-01-20"); // Saturday
      expect(saturday.isWeekday()).toBe(false);
    });
  });

  describe("daysInMonth", () => {
    it("should return number of days in month", () => {
      const january = new Date("2024-01-15");
      expect(january.daysInMonth()).toBe(31);

      const february = new Date("2024-02-15");
      expect(february.daysInMonth()).toBe(29); // 2024 is leap year

      const april = new Date("2024-04-15");
      expect(april.daysInMonth()).toBe(30);
    });
  });

  describe("beginningOfMonth", () => {
    it("should return first day of month", () => {
      const date = new Date("2024-01-15");
      const beginning = date.beginningOfMonth();
      expect(beginning.getDate()).toBe(1);
      expect(beginning.getHours()).toBe(0);
    });
  });

  describe("endOfMonth", () => {
    it("should return last day of month", () => {
      const date = new Date("2024-01-15");
      const end = date.endOfMonth();
      expect(end.getDate()).toBe(31);
      expect(end.getHours()).toBe(23);
    });
  });

  describe("beginningOfYear", () => {
    it("should return January 1st", () => {
      const date = new Date("2024-06-15");
      const beginning = date.beginningOfYear();
      expect(beginning.getMonth()).toBe(0);
      expect(beginning.getDate()).toBe(1);
      expect(beginning.getHours()).toBe(0);
    });
  });

  describe("beginningOfQuarter", () => {
    it("should return first day of quarter", () => {
      const date = new Date("2024-05-15");
      const beginning = date.beginningOfQuarter();
      expect(beginning.getMonth()).toBe(3);
      expect(beginning.getDate()).toBe(1);
      expect(beginning.getHours()).toBe(0);
    });
  });

  describe("endOfQuarter", () => {
    it("should return last day of quarter", () => {
      const date = new Date("2024-05-15");
      const end = date.endOfQuarter();
      expect(end.getMonth()).toBe(5);
      expect(end.getDate()).toBe(30);
      expect(end.getHours()).toBe(23);
    });
  });

  describe("quarter", () => {
    it("should return quarter number", () => {
      expect(new Date("2024-01-15").quarter()).toBe(1);
      expect(new Date("2024-04-15").quarter()).toBe(2);
      expect(new Date("2024-07-15").quarter()).toBe(3);
      expect(new Date("2024-10-15").quarter()).toBe(4);
    });
  });

  describe("quarters_since", () => {
    it("should return quarters elapsed since date", () => {
      const date1 = new Date("2024-01-15");
      const date2 = new Date("2024-10-15");
      expect(date2.quartersSince(date1)).toBe(3);
    });

    it("should handle negative quarters", () => {
      const date1 = new Date("2024-10-15");
      const date2 = new Date("2024-01-15");
      expect(date2.quartersSince(date1)).toBe(-3);
    });
  });

  describe("daysInQuarter", () => {
    it("should return number of days in quarter", () => {
      expect(new Date("2024-01-15").daysInQuarter()).toBe(91);
      expect(new Date("2024-04-15").daysInQuarter()).toBe(91);
      expect(new Date("2024-07-15").daysInQuarter()).toBe(92);
      expect(new Date("2024-10-15").daysInQuarter()).toBe(92);
    });
  });

  describe("nextWeek", () => {
    it("should return date in next week", () => {
      const date = new Date("2024-01-08");
      const nextWeek = date.nextWeek(1);
      expect(nextWeek.getDate()).toBeGreaterThan(8);
    });
  });

  describe("lastWeek", () => {
    it("should return date in last week", () => {
      const date = new Date("2024-01-15");
      const lastWeek = date.lastWeek(1);
      expect(lastWeek.getDate()).toBeLessThan(15);
    });
  });

  describe("nextMonth", () => {
    it("should return date in next month", () => {
      const date = new Date("2024-01-15");
      const nextMonth = date.nextMonth();
      expect(nextMonth.getMonth()).toBe(1);
    });

    it("should handle year boundary", () => {
      const date = new Date("2024-12-15");
      const nextMonth = date.nextMonth();
      expect(nextMonth.getMonth()).toBe(0);
      expect(nextMonth.getFullYear()).toBe(2025);
    });
  });

  describe("lastMonth", () => {
    it("should return date in last month", () => {
      const date = new Date("2024-01-15");
      const lastMonth = date.lastMonth();
      expect(lastMonth.getMonth()).toBe(11);
      expect(lastMonth.getFullYear()).toBe(2023);
    });
  });

  describe("nextQuarter", () => {
    it("should return date in next quarter", () => {
      const date = new Date("2024-01-15");
      const nextQuarter = date.nextQuarter();
      expect(nextQuarter.getMonth()).toBe(3);
    });
  });

  describe("lastQuarter", () => {
    it("should return date in last quarter", () => {
      const date = new Date("2024-01-15");
      const lastQuarter = date.lastQuarter();
      expect(lastQuarter.getMonth()).toBe(9);
      expect(lastQuarter.getFullYear()).toBe(2023);
    });
  });

  describe("nextYear", () => {
    it("should return date in next year", () => {
      const date = new Date("2024-01-15");
      const nextYear = date.nextYear();
      expect(nextYear.getFullYear()).toBe(2025);
    });
  });

  describe("lastYear", () => {
    it("should return date in last year", () => {
      const date = new Date("2024-01-15");
      const lastYear = date.lastYear();
      expect(lastYear.getFullYear()).toBe(2023);
    });
  });

  describe("isThisWeek", () => {
    it("should detect dates in current week", () => {
      const today = new Date();
      expect(today.isThisWeek()).toBe(true);
    });
  });

  describe("isThisMonth", () => {
    it("should detect dates in current month", () => {
      const today = new Date();
      expect(today.isThisMonth()).toBe(true);
    });

    it("should reject dates in other months", () => {
      const date = new Date();
      date.setMonth(date.getMonth() === 0 ? 11 : date.getMonth() - 1);
      expect(date.isThisMonth()).toBe(false);
    });
  });

  describe("isThisQuarter", () => {
    it("should detect dates in current quarter", () => {
      const today = new Date();
      expect(today.isThisQuarter()).toBe(true);
    });
  });

  describe("isThisYear", () => {
    it("should detect dates in current year", () => {
      const today = new Date();
      expect(today.isThisYear()).toBe(true);
    });
  });

  describe("isMonday", () => {
    it("should detect Mondays", () => {
      const monday = new Date("2024-01-08");
      expect(monday.isMonday()).toBe(true);
    });
  });

  describe("isFriday", () => {
    it("should detect Fridays", () => {
      const friday = new Date("2024-01-12");
      expect(friday.isFriday()).toBe(true);
    });
  });

  describe("isSunday", () => {
    it("should detect Sundays", () => {
      const sunday = new Date("2024-01-07");
      expect(sunday.isSunday()).toBe(true);
    });
  });

  describe("between", () => {
    it("should check if date is between two dates", () => {
      const start = new Date("2024-01-01");
      const middle = new Date("2024-01-15");
      const end = new Date("2024-01-31");
      expect(middle.between(start, end)).toBe(true);
    });

    it("should return false if outside range", () => {
      const start = new Date("2024-01-01");
      const outside = new Date("2024-02-01");
      const end = new Date("2024-01-31");
      expect(outside.between(start, end)).toBe(false);
    });
  });

  describe("daysUntil", () => {
    it("should calculate days until future date", () => {
      const date1 = new Date("2024-01-01");
      const date2 = new Date("2024-01-08");
      expect(date1.daysUntil(date2)).toBe(7);
    });

    it("should return negative for past date", () => {
      const date1 = new Date("2024-01-08");
      const date2 = new Date("2024-01-01");
      expect(date1.daysUntil(date2)).toBe(-7);
    });
  });

  describe("daysSince", () => {
    it("should calculate days since date", () => {
      const date1 = new Date("2024-01-15");
      const date2 = new Date("2024-01-22");
      expect(date2.daysSince(date1)).toBe(7);
    });
  });
});

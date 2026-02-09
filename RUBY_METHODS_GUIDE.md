# Ruby-Style Methods Guide

This document describes the Ruby-inspired utility methods added to the Date API and Temporal API for better date/time manipulation in TypeScript/JavaScript.

## Overview

These methods bring powerful Ruby ActiveSupport-style date utilities to JavaScript, making it easier to work with quarters, relative date navigation, temporal checks, and date ranges.

## Quarter Methods

### `quarter(): number`
Returns the quarter of the year (1-4).

```typescript
const date = new Date("2024-05-15");
console.log(date.quarter()); // 2
```

### `quartersSince(other: Date): number`
Returns the number of quarters elapsed since another date.

```typescript
const date1 = new Date("2024-01-15");
const date2 = new Date("2024-10-15");
console.log(date2.quartersSince(date1)); // 3
```

### `beginningOfQuarter(): Date`
Returns the first day of the current quarter.

```typescript
const date = new Date("2024-05-15");
console.log(date.beginningOfQuarter()); // 2024-04-01
```

### `endOfQuarter(): Date`
Returns the last day of the current quarter.

```typescript
const date = new Date("2024-05-15");
console.log(date.endOfQuarter()); // 2024-06-30
```

### `daysInQuarter(): number`
Returns the total number of days in the current quarter.

```typescript
const date = new Date("2024-01-15");
console.log(date.daysInQuarter()); // 91
```

## Object Extensions

### `isBlank(): boolean`
Returns true if the object is null, undefined, an empty string, an empty array, or an empty object.

```typescript
({}).isBlank(); // true
([1]).isBlank(); // false
```

### `isPresent(): boolean`
The opposite of `isBlank()`.

### `presence(): this | undefined`
Returns the object if it is present, otherwise returns `undefined`.

```typescript
"".presence(); // undefined
"hello".presence(); // "hello"
```

### `try(method: string, ...args: any[]): any`
Safely calls a method if it exists on the object.

```typescript
const obj = { sayHello: () => "Hi!" };
obj.try("sayHello"); // "Hi!"
obj.try("nonExistent"); // undefined
```

### `isIn(collection: any[] | Set<any> | Map<any, any> | string): boolean`
Checks if the object is in the specified collection.

```typescript
"a".isIn(["a", "b"]); // true
"a".isIn("abc"); // true
```

## String Extensions

### `tableize(): string`
Creates the name of a table from a class name.

```typescript
"User".tableize(); // "users"
"AdminUser".tableize(); // "admin_users"
```

### `classify(): string`
Create a class name from a plural table name.

```typescript
"users".classify(); // "User"
```

### `foreignKey(separateClassNameAndId?: boolean): string`
Creates a foreign key name from a class name.

```typescript
"User".foreignKey(); // "user_id"
"User".foreignKey(false); // "userid"
```

## Array Extensions

### `many(callback?: (item: T, index: number) => boolean): boolean`
Returns true if the collection has more than one element.

```typescript
[1, 2].many(); // true
[1].many(); // false
```

### `toSentence(options?: { wordsConnector?: string; lastWordConnector?: string; twoWordsConnector?: string }): string`
Converts the array into a human-readable sentence.

```typescript
["a", "b", "c"].toSentence(); // "a, b, and c"
```

## Navigation Methods

### Month Navigation

#### `nextMonth(): Date`
Returns a date one month in the future.

```typescript
const date = new Date("2024-01-15");
console.log(date.nextMonth()); // 2024-02-15
```

#### `lastMonth(): Date`
Returns a date one month in the past.

```typescript
const date = new Date("2024-01-15");
console.log(date.lastMonth()); // 2023-12-15
```

### Quarter Navigation

#### `nextQuarter(): Date`
Returns a date one quarter in the future.

```typescript
const date = new Date("2024-01-15");
console.log(date.nextQuarter()); // 2024-04-15
```

#### `lastQuarter(): Date`
Returns a date one quarter in the past.

```typescript
const date = new Date("2024-01-15");
console.log(date.lastQuarter()); // 2023-10-15
```

### Year Navigation

#### `nextYear(): Date`
Returns a date one year in the future.

```typescript
const date = new Date("2024-01-15");
console.log(date.nextYear()); // 2025-01-15
```

#### `lastYear(): Date`
Returns a date one year in the past.

```typescript
const date = new Date("2024-01-15");
console.log(date.lastYear()); // 2023-01-15
```

### Week Navigation

#### `nextWeek(day?: number): Date`
Returns a date in the next week. Optionally specify a day of week (0=Sunday, 1=Monday, etc).

```typescript
const date = new Date("2024-01-15");
console.log(date.nextWeek()); // Next week's date
console.log(date.nextWeek(1)); // Next Monday
```

#### `lastWeek(day?: number): Date`
Returns a date in the last week.

```typescript
const date = new Date("2024-01-15");
console.log(date.lastWeek()); // Last week's date
```

## Day-of-Week Checks

Check if a date falls on a specific day of the week:

### `isMonday(): boolean`
### `isTuesday(): boolean`
### `isWednesday(): boolean`
### `isThursday(): boolean`
### `isFriday(): boolean`
### `isSaturday(): boolean`
### `isSunday(): boolean`

```typescript
const date = new Date("2024-01-15"); // Monday
console.log(date.isMonday()); // true
console.log(date.isFriday()); // false
```

## Temporal Checks

### `isThisWeek(): boolean`
Returns true if the date falls in the current week.

```typescript
const today = new Date();
console.log(today.isThisWeek()); // true
```

### `isThisMonth(): boolean`
Returns true if the date is in the current month and year.

```typescript
const today = new Date();
console.log(today.isThisMonth()); // true
```

### `isThisQuarter(): boolean`
Returns true if the date is in the current quarter and year.

```typescript
const today = new Date();
console.log(today.isThisQuarter()); // true
```

### `isThisYear(): boolean`
Returns true if the date is in the current year.

```typescript
const today = new Date();
console.log(today.isThisYear()); // true
```

## Range Methods

### `between(start: Date, end: Date): boolean`
Returns true if the date falls between two dates (inclusive).

```typescript
const date = new Date("2024-01-15");
const start = new Date("2024-01-01");
const end = new Date("2024-01-31");
console.log(date.between(start, end)); // true
```

### `daysUntil(other: Date): number`
Returns the number of days until another date. Negative for past dates.

```typescript
const date1 = new Date("2024-01-01");
const date2 = new Date("2024-01-08");
console.log(date1.daysUntil(date2)); // 7
```

### `daysSince(other: Date): number`
Returns the number of days since another date.

```typescript
const date1 = new Date("2024-01-01");
const date2 = new Date("2024-01-08");
console.log(date2.daysSince(date1)); // 7
```

## Temporal API Support

All of these methods are also available on `Temporal.PlainDate` and `Temporal.PlainDateTime` when the modern Temporal API is available:

```typescript
const date = Temporal.PlainDate.from("2024-05-15");
console.log(date.quarter()); // 2
console.log(date.nextMonth()); // 2024-06-15
console.log(date.isFriday()); // false
```

The methods work identically on both Date and Temporal types, allowing seamless switching between the two APIs.

## Implementation Notes

- All methods return new Date/Temporal instances; they don't modify the original
- Methods use local time (not UTC) for consistency with JavaScript Date behavior
- The Temporal API versions are also available but require the Temporal API to be available in the runtime
- Day-of-week calculations use JavaScript's standard (0 = Sunday, 6 = Saturday)

# Temporal API Usage Guide

This guide covers the modern Temporal API support in Actype Support.

## What is Temporal?

[Temporal](https://tc39.es/proposal-temporal/) is a modern JavaScript API for working with dates and times. It's more precise, safer, and more feature-rich than the legacy `Date` object.

Key advantages:
- **Immutable** - Temporal objects are immutable like strings and numbers
- **No timezone confusion** - Separate types for dates with and without time zones
- **Proper arithmetic** - Counting days actually works correctly (Date objects have DST issues)
- **Better API** - More intuitive methods for common operations

## Availability

Temporal support in Actype will:
1. **Auto-detect** - Checks if Temporal is available in the environment
2. **Enhance Date objects** - If available, Date methods use Temporal internally for better accuracy
3. **Extend Temporal types** - Adds the same convenient methods to Temporal.PlainDate and Temporal.PlainDateTime
4. **Graceful fallback** - Uses native Date implementations if Temporal isn't available

## Using with Date Objects

Date methods automatically use Temporal when available:

```typescript
import "actype-support";

const date = new Date("2024-01-15");

// These methods use Temporal internally if available
date.beginning_of_month();     // Jan 1, 2024
date.end_of_month();           // Jan 31, 2024
date.tomorrow();               // Jan 16, 2024
date.advance({ days: 5 });     // Jan 20, 2024
date.is_weekend();             // false or true
```

## Using with Temporal.PlainDate

For the best experience, use Temporal.PlainDate directly:

```typescript
import "actype-support";

const date = Temporal.PlainDate.from("2024-01-15");

// Navigation
date.tomorrow();               // 2024-01-16
date.yesterday();              // 2024-01-14
date.advance({ months: 1 });   // 2024-02-15

// Month boundaries
date.beginning_of_month();     // 2024-01-01
date.end_of_month();           // 2024-01-31

// Year boundaries
date.beginning_of_year();      // 2024-01-01
date.end_of_year();            // 2024-12-31

// Week operations
date.beginning_of_week();      // 2024-01-15 (Monday)
date.end_of_week();            // 2024-01-21 (Sunday)

// Checks
date.is_weekend();             // false
date.is_weekday();             // true
date.is_today();               // false
date.is_past();                // true (Jan 15 is in the past)
date.is_future();              // false

// Info
date.iso_week;                 // 3 (week number of the year)
date.days_in_month();          // 31

// Conversions
const jsDate = date.to_date(); // Convert to JavaScript Date
```

## Using with Temporal.PlainDateTime

For date + time operations:

```typescript
import "actype-support";

const dateTime = Temporal.PlainDateTime.from("2024-01-15T14:30:00");

// Time boundaries
dateTime.beginning_of_day();   // 2024-01-15T00:00:00
dateTime.end_of_day();         // 2024-01-15T23:59:59.999
dateTime.midnight();           // 2024-01-15T00:00:00
dateTime.noon();               // 2024-01-15T12:00:00

// Date navigation (returns PlainDateTime)
dateTime.tomorrow();           // 2024-01-16T14:30:00
dateTime.yesterday();          // 2024-01-14T14:30:00

// Advanced arithmetic with hours, minutes, seconds
dateTime.advance({
  days: 5,
  hours: 2,
  minutes: 30,
  seconds: 15
});                            // 2024-01-20T17:00:15

// Change components
dateTime.change({
  hour: 9,
  minute: 0,
  second: 0
});                            // 2024-01-15T09:00:00

// Relative time
dateTime.from_now(3600);       // Add 1 hour
dateTime.ago(3600);            // Subtract 1 hour

// Time info
dateTime.seconds_since_midnight(); // 52200 (14.5 hours in seconds)

// All PlainDate methods work too
dateTime.beginning_of_month(); // 2024-01-01T14:30:00
dateTime.is_weekend();         // false
dateTime.iso_week;             // 3

// Conversions
const jsDate = dateTime.to_date(); // Convert to JavaScript Date
const plainDate = dateTime.toPlainDate(); // Get just the date part
```

## Common Patterns

### Getting dates for a month
```typescript
const date = Temporal.PlainDate.from("2024-01-15");
const start = date.beginning_of_month();  // 2024-01-01
const end = date.end_of_month();          // 2024-01-31

// Iterate through month
const current = start;
while (Temporal.PlainDate.compare(current, end) <= 0) {
  console.log(current.toString());
  current = current.add({ days: 1 });
}
```

### Working with weeks
```typescript
const date = Temporal.PlainDate.from("2024-01-15");
const weekStart = date.beginning_of_week();    // Monday
const weekEnd = date.end_of_week();            // Sunday

// Get Monday as start day (ISO standard)
const weekStartISO = date.beginning_of_week(1);  // Monday
const weekEndISO = date.end_of_week(1);          // Sunday
```

### Checking date ranges
```typescript
const date = Temporal.PlainDate.from("2024-01-15");
const today = Temporal.PlainDate.from(new Date().toISOString().split('T')[0]);

const isInPast = Temporal.PlainDate.compare(date, today) < 0;
const isInFuture = Temporal.PlainDate.compare(date, today) > 0;
const isToday = Temporal.PlainDate.compare(date, today) === 0;
```

### Working with time calculations
```typescript
const start = Temporal.PlainDateTime.from("2024-01-15T09:00:00");
const end = Temporal.PlainDateTime.from("2024-01-15T17:30:00");

// Calculate duration
const duration = end.since(start);  // Native Temporal method
console.log(duration.hours);        // 8
console.log(duration.minutes);      // 30
```

## Environment Detection

To check if Temporal is available:

```typescript
const hasTemporalSupport = typeof Temporal !== 'undefined' && 
                          typeof Temporal.PlainDate !== 'undefined';

if (hasTemporalSupport) {
  const date = Temporal.PlainDate.from("2024-01-15");
  // Use Temporal
} else {
  const date = new Date("2024-01-15");
  // Use Date fallback
}
```

## Browser Support

As of now, Temporal is not yet widely supported in browsers. For development and Node.js environments, use the [polyfill](https://www.npmjs.com/package/proposal-temporal) or rely on the Date fallback.

```bash
npm install proposal-temporal
# or with Bun:
bun add proposal-temporal
```

Then import it before using Temporal:
```typescript
import "proposal-temporal";
import "actype-support";
```

## TypeScript Support

Full TypeScript support for both Date and Temporal extensions:

```typescript
import "actype-support";

// Type-safe Temporal usage
const date: Temporal.PlainDate = Temporal.PlainDate.from("2024-01-15");
const result: Temporal.PlainDate = date.tomorrow();

// Type-safe Date usage
const jsDate: Date = new Date();
const result: Date = jsDate.beginning_of_day();
```

## Performance Notes

When Temporal is available, date operations are generally:
- **More accurate** - No DST or timezone issues
- **Simpler** - No implicit type conversions
- **Immutable** - Safe from mutations

The library automatically uses Temporal when available, so Date methods are as performant as possible.

## Migration Path

If you're currently using Date and want to migrate to Temporal:

1. Replace `new Date()` with `Temporal.PlainDate.from(...)` or `Temporal.PlainDateTime.from(...)`
2. All the same convenience methods work (e.g., `.beginning_of_day()`)
3. Use `.to_date()` to convert back to Date when needed
4. Enjoy safer, more predictable date handling!

## More Information

- [Temporal Proposal](https://tc39.es/proposal-temporal/)
- [MDN Temporal Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)
- [Temporal Cookbook](https://tc39.es/proposal-temporal/docs/)

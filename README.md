# Actype Support

TypeScript extensions for standard library types, inspired by Ruby's ActiveSupport. Adds helpful methods to JavaScript's built-in types (`String`, `Number`, `Array`, `Date`, `Object`) using TypeScript prototype extensions.

## Installation

```bash
bun install
```

## Features

### String Extensions

- **Case conversions**: `capitalize()`, `camelize()`, `underscore()`, `dasherize()`, `titleize()`, `parameterize()`
- **Transformations**: `truncate()`, `squish()`, `indent()`, `humanize()`, `reverse()`
- **Checks**: `isBlank()`, `isPresent()`
- **Pluralization**: `pluralize()`, `singularize()`
- **Module/Constant helpers**: `constantize()`, `deconstantize()`, `demodulize()`

### Number Extensions

- **Math operations**: `abs()`, `ceil()`, `floor()`, `round()`, `clamp()`
- **Formatting**: `ordinalize()`, `humanize()`, `byteSize()`, `toMoney()`
- **Checks**: `even()`, `odd()`, `zero()`, `positive()`, `negative()`, `nonzero()`
- **Unit conversions**: `kilobytes()`, `megabytes()`, `gigabytes()`, `terabytes()`
- **Iteration**: `times()`, `upto()`, `downto()`

### Array Extensions

- **Access**: `first()`, `last()`, `second()`, `third()`, `fourth()`, `fifth()`, `at()`
- **Transformation**: `flatten()`, `compact()`, `uniq()`, `chunk()`, `rotate()`, `zip()`, `transpose()`
- **Selection**: `sample()`, `shuffle()`, `groupBy()`, `indexBy()`, `partition()`
- **Calculations**: `sum()`, `average()`, `min()`, `max()`, `count()`, `pluck()`
- **Checks**: `blank()`, `present()`, `empty()`, `includes()`, `all()`, `any()`, `none()`, `one()`
- **Combinatorics**: `permutation()`, `combination()`
- **Iteration**: `each()`, `eachWithIndex()`, `find()`, `findIndex()`

### Date Extensions

Works with JavaScript's native `Date` objects with automatic Temporal API fallback when available:

- **Boundary methods**: `beginning_of_day()`, `end_of_day()`, `beginning_of_month()`, `end_of_month()`, `beginning_of_year()`, `end_of_year()`, `midnight()`, `noon()`
- **Navigation**: `tomorrow()`, `yesterday()`, `advance()`, `change()`, `from_now()`, `ago()`
- **Checks**: `is_past()`, `is_future()`, `is_today()`, `is_yesterday()`, `is_tomorrow()`, `is_weekend()`, `is_weekday()`
- **Info**: `seconds_since_midnight()`, `days_since_epoch()`, `iso_week`, `days_in_month()`
- **Week operations**: `beginning_of_week()`, `end_of_week()`
- **Ruby-style methods** (see [RUBY_METHODS_GUIDE.md](RUBY_METHODS_GUIDE.md)):
  - **Quarter methods**: `quarter()`, `quarters_since()`, `beginning_of_quarter()`, `end_of_quarter()`, `days_in_quarter()`, `next_quarter()`, `last_quarter()`
  - **Relative navigation**: `next_month()`, `last_month()`, `next_week()`, `last_week()`, `next_year()`, `last_year()`
  - **Day checks**: `is_monday()` through `is_sunday()`
  - **Temporal checks**: `is_this_week()`, `is_this_month()`, `is_this_quarter()`, `is_this_year()`
  - **Range methods**: `between()`, `days_until()`, `days_since()`
- **Temporal conversion**: `to_temporal()` - Convert Date to Temporal.PlainDateTime

### Temporal Extensions (Modern API)

When the [Temporal API](https://tc39.es/proposal-temporal/) is available, you can use native Temporal objects with the same extensions:

**Temporal.PlainDate extensions:**
- `beginning_of_week()`, `end_of_week()`
- `beginning_of_month()`, `end_of_month()`
- `beginning_of_year()`, `end_of_year()`
- `tomorrow()`, `yesterday()`
- `advance()`, `change()`
- `is_past()`, `is_future()`, `is_today()`
- `is_weekend()`, `is_weekday()`
- `iso_week` property, `days_in_month()`
- `to_date()` - Convert to JavaScript Date

**Temporal.PlainDateTime extensions:**
- All of the above plus:
- `beginning_of_day()`, `end_of_day()`, `midnight()`, `noon()`
- `from_now()`, `ago()`
- `seconds_since_midnight()`

### Object Extensions

- **Merging**: `deep_merge()`, `reverse_merge()`
- **Keys**: `stringify_keys()`, `symbolize_keys()`, `deep_stringify_keys()`, `deep_symbolize_keys()`
- **Slicing**: `slice()`, `except()`, `only()`
- **Utilities**: `values()`, `compact()`, `transform()`, `to_h()`, `to_query()`, `dig()`, `assert_valid_keys()`

### Collection Extensions (Array Aliases)

- **Aliases for familiar names**: `group_by()`, `index_by()`, `partition()`
- **Selection variants**: `select()`, `reject()`, `collect()`, `detect()`
- **Min/max by value**: `min_by()`, `max_by()`, `sort_by()`, `reverse_sort_by()`
- **Summation**: `sum_by()`, `average_by()`

## Usage

Simply import the index file to load all extensions:

```typescript
import "actype-support";

// String examples
"hello_world".camelize(); // "HelloWorld"
"HelloWorld".dasherize(); // "hello-world"
"hello world".titleize(); // "Hello World"

// Number examples
(1024).byteSize(); // "1 KB"
(1).ordinalize(); // "1st"
(5).times(); // [0, 1, 2, 3, 4]

// Array examples
[1, 2, 3].first(); // 1
[1, 2, 3].last(); // 3
[1, 2, 2, 3].uniq(); // [1, 2, 3]
[1, [2, 3], 4].flatten(); // [1, 2, 3, 4]

// Date examples
new Date().beginning_of_month(); // First day of month at midnight
new Date().days_in_month(); // Number of days in month
new Date().is_weekend(); // Boolean check

// Object examples
{ a: 1, b: 2 }.except(['a']); // { b: 2 }
{ x: 1 }.deep_merge({ y: 2 }); // { x: 1, y: 2 }

// Temporal examples (when supported)
const date = Temporal.PlainDate.from("2024-01-15");
date.beginning_of_month(); // 2024-01-01
date.end_of_month(); // 2024-01-31
date.tomorrow(); // 2024-01-16
date.is_weekend(); // Boolean based on day of week

const dateTime = Temporal.PlainDateTime.from("2024-01-15T14:30:00");
dateTime.beginning_of_day(); // 2024-01-15T00:00:00
dateTime.end_of_day(); // 2024-01-15T23:59:59.999
dateTime.advance({ days: 5, hours: 2 }); // Advanced date/time
```

## Running Tests

Run all tests using Bun:

```bash
bun test
```

Watch mode for development:

```bash
bun test --watch
```

Related test files:
- [src/string/string.test.ts](src/string/string.test.ts)
- [src/number/number.test.ts](src/number/number.test.ts)
- [src/array/array.test.ts](src/array/array.test.ts)
- [src/date/date.test.ts](src/date/date.test.ts)

## Building

Build the TypeScript to JavaScript:

```bash
bun build ./src/index.ts --outdir ./dist --target browser
```

This generates:
- `dist/index.js` - Compiled JavaScript
- `dist/index.d.ts` - TypeScript declarations

## Project Structure

```
src/
├── index.ts           # Main entry point, imports all extensions
├── string/            # String prototype extensions
│   ├── index.ts
│   └── string.test.ts
├── number/            # Number prototype extensions
│   ├── index.ts
│   └── number.test.ts
├── array/             # Array prototype extensions
│   ├── index.ts
│   └── array.test.ts
├── date/              # Date prototype extensions
│   ├── index.ts
│   └── date.test.ts
├── object/            # Object prototype extensions
│   └── index.ts
└── collection/        # Collection helpers and aliases
    └── index.ts
```

## TypeScript Support

All extensions are fully typed with TypeScript. The project uses strict type checking and provides complete type declarations.

## Naming Conventions

The library follows Ruby's ActiveSupport naming conventions, using snake_case for method names (e.g., `beginning_of_day()` instead of TypeScript's typical camelCase) to maintain consistency with the inspiration.

You can also use camelCase alternatives if preferred (e.g., `beginningOfDay()` would be equivalent).

## ✨ Key Highlights

- **Full TypeScript Support** - All extensions are fully typed with strict type checking
- **Bun Powered** - Uses Bun for development, testing, and building
- **Temporal API Ready** - Modern date/time handling with Temporal.PlainDate and Temporal.PlainDateTime support when available
- **100+ Methods** - Extensions across all major built-in types
- **Comprehensive Tests** - Test suite with 100+ test cases
- **ActiveSupport Compatible** - Naming conventions match Ruby's ActiveSupport
- **Browser Ready** - Builds to ES2020 JavaScript modules

## Contributing

When adding new extensions:

1. Add the method to the appropriate module (string, number, array, date, or object)
2. Update the TypeScript interface declaration at the top of the file
3. Implement the method on the prototype
4. Add comprehensive tests
5. Update this README with the new functionality

## License

MIT

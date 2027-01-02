# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/common/operations`

Shared TypeScript filter-operation enums, emitted under `data-api/common/operations`. Each enum value string equals its member name.

| File | Purpose |
| --- | --- |
| `_BooleanOperation.ts.hbs` | Exports enum `_BooleanOperation`: `equals`, `notEquals`, `isNotEmpty`, `isEmpty`. |
| `_EnumerationOperation.ts.hbs` | Exports enum `_EnumerationOperation` with the same four members as `_BooleanOperation`. |
| `_NumericOperation.ts.hbs` | Exports enum `_NumericOperation`: `lessThan`, `greaterThan`, `lessOrEqual`, `greaterOrEqual`, `equal`, `notEqual`, `isNotEmpty`, `isEmpty`. |
| `_StringOperation.ts.hbs` | Exports enum `_StringOperation`: the numeric comparisons plus `matches` and `like`, and `isNotEmpty`, `isEmpty`. |
| `index.ts.hbs` | Barrel file re-exporting the four `_*Operation` enums. |

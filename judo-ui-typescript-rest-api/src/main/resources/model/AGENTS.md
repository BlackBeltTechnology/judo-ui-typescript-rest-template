# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/model`

Handlebars templates that generate the TypeScript model types of the REST API: one interface per class, one enum per enumeration, and one fault container per operation.

| File | Purpose |
| --- | --- |
| `class.ts.hbs` | Generates the `classDataName` interface extending `JudoTechnicalIdentifiable`, with optional `__identifier`. Required attributes and relations have no `?`; optional ones are `?: null \| …`. Emits `Attributes` and `Relations` string-union types only when non-empty, and a `Stored` interface extending `JudoStored`. |
| `enum.ts.hbs` | Generates an `enum` whose values equal the member names, plus `get…LiteralByOrdinal` and `get…OrdinalByLiteral`. Both switches use the last member as `default`, so an unknown ordinal or literal silently maps to the last member. |
| `operation.ts.hbs` | Generates the `FaultContainerName` interface with one optional `faultKey` field per fault, typed `null \| <fault target type>`. Imports one type per fault target from `./`. |

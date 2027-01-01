# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/rest`

Handlebars templates for the generated REST client support code: header constants, response and filter types, mask and query-customizer builders, and the serializers that convert between UI and service values.

| File | Purpose |
| --- | --- |
| `filterable.ts.hbs` | Generates a `restFilterName` interface with `value` and `operator`. `value` is the enum type for enumerations, otherwise the TypeScript type of the data type. |
| `headers.ts.hbs` | Exports header constants `X_JUDO_SIGNED_IDENTIFIER`, `X_JUDO_COUNT_RECORDS`, `X_JUDO_COUNT`, `X_JUDO_MASK`, `X_JUDO_MARK_SELECTED_RANGE_ITEMS`. `X_JUDO_COUNT` value is lower case, the others are not. |
| `mask.ts.hbs` | Generates a `MaskBuilder` subclass per class, plus `RelationMaskBuilder` subclasses for aggregated relations. Constructor `props` are typed from `generateBuilderProps`. |
| `maskBuilder.ts.hbs` | Exports `MaskBuilder` and `RelationMaskBuilder`. `build()` dedupes strings and nested builders with `Set` and emits `{a,b}`; an empty mask builds to `{}`. Relation masks prefix the relation name. |
| `queryCustomizer.ts.hbs` | Generates a `QueryCustomizer` interface per class extending the common `QueryCustomizer`. Adds an optional array of filters for each filterable attribute. |
| `queryCustomizerSerializer.ts.hbs` | Exports `serialize…QueryCustomizer`. Renames filter keys to `filter…` while destructuring. A filter value that is not an array is dropped, and `_seek.lastItem` is serialized with the stored serializer. |
| `requestResponse.ts.hbs` | Exports `JudoRequestHeaders` and `JudoRestResponse<T>`, which extends `AxiosResponse` and types the `X_JUDO_COUNT` header as an optional string. |
| `serialization.ts.hbs` | Exports date, time and timestamp converters and `serializerUtil`. A date-only string becomes local midnight. `uiTimeToServiceTime` has commented-out code; `serviceTimeToUiTime` declares a local `format` that shadows the imported one. |
| `serializer.ts.hbs` | Generates a `…Serializer` class per class and a `…StoredSerializer` wrapper with `getInstance()`. Deserialize sets a draft `__identifier` with `uuidv4` when missing. Per-relation `…Serializer` fields are declared but never assigned or read. |

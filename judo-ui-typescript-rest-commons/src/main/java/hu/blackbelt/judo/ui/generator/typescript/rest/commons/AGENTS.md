# AGENTS.md — `judo-ui-typescript-rest-commons/src/main/java/hu/blackbelt/judo/ui/generator/typescript/rest/commons`

Shared Java template helper for the TypeScript REST generators: naming of classes, services and parameters.

| File | Purpose |
| --- | --- |
| `UiCommonsHelper.java` | `@TemplateHelper` class `UiCommonsHelper`. `classDataName(ClassType, suffix)`, `serviceClassName`, `serviceRelationName`, `restParamName`, `firstToUpper`, `firstToLower`. Class and relation names join all `::` segments; `restParamName` keeps only the last one, split on `.` and capitalised. `getXMIID` casts `eResource()` to `XMIResource` unchecked. |

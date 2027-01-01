# AGENTS.md — `judo-ui-typescript-rest-commons/src/main/java/hu/blackbelt/judo/ui/generator/typescript/rest/commons`

Shared Java template helper for the TypeScript REST generators: naming of classes, services and parameters.

| File | Purpose |
| --- | --- |
| `UiCommonsHelper.java` | `@TemplateHelper` class `UiCommonsHelper`. `classDataName(ClassType, suffix)`, `serviceClassName`, `serviceRelationName`, `restParamName`, `firstToUpper`, `firstToLower`. Names split on `::` and segments are concatenated with no separator. `getXMIID` casts `eResource()` to `XMIResource` without a check, so other resource types fail the cast. |

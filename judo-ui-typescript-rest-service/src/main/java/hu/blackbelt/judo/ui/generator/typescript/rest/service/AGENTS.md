# AGENTS.md — `judo-ui-typescript-rest-service/src/main/java/hu/blackbelt/judo/ui/generator/typescript/rest/service`

Java template helper for the service generator: ordering and import-token sets.

| File | Purpose |
| --- | --- |
| `UiServiceHelper.java` | `@TemplateHelper` class `UiServiceHelper`. Sorted: `getAccessRelationsTypes`, `getNotAccessRelationsTypes`. Import sets: `accessJoinedImportTokens`, `joinedTokensForApiImport`, `joinedTokensForApiImportClassService`. `fillImportTokens` and `fillOperationTokens` call `getInput()` unchecked after `getIsInputRangeable()`. Access-relation imports do so for every operation. |

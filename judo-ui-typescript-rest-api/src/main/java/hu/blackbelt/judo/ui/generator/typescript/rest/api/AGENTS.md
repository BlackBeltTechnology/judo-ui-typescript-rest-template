# AGENTS.md — `judo-ui-typescript-rest-api/src/main/java/hu/blackbelt/judo/ui/generator/typescript/rest/api`

Java package of the `@TemplateHelper` classes for the TypeScript REST generator. The helpers are called from the templates in `src/main/resources`.

| File | Purpose |
| --- | --- |
| `StoredVariableHelper.java` | `@TemplateHelper` and `@ContextAccessor` holder. `bindContext(Map)` binds the thread-local template context; `isDebugPrint()` parses the `debugPrint` variable with `Boolean.parseBoolean`. Javadoc says helpers cannot see the handlebars context; the holder works around that. |
| `UiGeneralHelper.java` | `@TemplateHelper` with static helpers for the REST templates: `getClassTypes`, `getEnumerationTypes`, `getFilterableDataTypes`, `getImportTokens`, `modelImportTokens`, `generateBuilderProps`, `typescriptType`. `getClassTypes` excludes actors; the `TRANSFER_SKIP_SEGMENT` filter is commented out. `@Log` is declared and never used. |

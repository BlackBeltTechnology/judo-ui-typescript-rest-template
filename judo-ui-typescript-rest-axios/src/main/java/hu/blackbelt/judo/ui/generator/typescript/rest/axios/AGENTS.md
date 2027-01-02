# AGENTS.md — `judo-ui-typescript-rest-axios/src/main/java/hu/blackbelt/judo/ui/generator/typescript/rest/axios`

Java template helper for the axios generator. Static methods are callable from the `data-axios` Handlebars templates.

| File | Purpose |
| --- | --- |
| `UiAxiosHelper.java` | `@TemplateHelper` class `UiAxiosHelper`. Builds REST paths: `restPath`, `classTypeRestPath`, `operationRestPath`, `relationRestPath`, `rootPathForApp`. `isGetOperation` is true only for a stateless operation without input. `restPath` uses `getSimpleName`, `classTypeRestPath` uses `getName`. `restPath` keeps a commented-out line and a null check on `suffix` that never applies. |

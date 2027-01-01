# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources`

Generator resources: the shared generated-file header and the template registry `ui-typescript-rest.yaml`.

| File | Purpose |
| --- | --- |
| `fragment.header.hbs` | Banner partial for generated sources. Prints `template.factoryExpression` or `<actor>` when unset, `template.pathExpression`, `template.name` and `template.templateName`. The base URL line appears only when `isDebugPrint`. |
| `ui-typescript-rest.yaml` | Template registry: `templates:` entries with `name`, `pathExpression`, `templateName`. Common entries and fixed-path REST entries set `applicationBased` only. Per-element entries add `factoryExpression` and `templateContext`; `queryCustomizer.ts.hbs` and `queryCustomizerSerializer.ts.hbs` have these two but lack `applicationBased`. |

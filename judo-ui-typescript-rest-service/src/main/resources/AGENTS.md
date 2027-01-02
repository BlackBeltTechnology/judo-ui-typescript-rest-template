# AGENTS.md — `judo-ui-typescript-rest-service/src/main/resources`

Generator resources for the service module: the generated-file header partial and the list of templates that produce the `data-service` files.

| File | Purpose |
| --- | --- |
| `fragment.header.hbs` | Header partial for every generated file. Same text as the axios module's `fragment.header.hbs`. Prints the factory expression (or `<actor>`), the path expression, the template name, and the base URL only when `isDebugPrint` is set. |
| `ui-typescript-rest.yaml` | Template list for the service generator. Writes `AccessService.ts`, one `<Service>.ts` per class, one per relation, and `index.ts` under `data-service/`. The class and relation templates get `application` as context. |

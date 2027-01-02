# AGENTS.md — `judo-ui-typescript-rest-axios/src/main/resources`

Generator resources for the axios module: the generated-file header partial and the list of templates that produce the `data-axios` files.

| File | Purpose |
| --- | --- |
| `fragment.header.hbs` | Header partial for every generated file. Prints the factory expression (or `<actor>`), the path expression, the template name, and the base URL only when `isDebugPrint` is set. |
| `ui-typescript-rest.yaml` | Template list for the axios generator. Writes `AxiosProvider.ts`, `JudoAxiosProvider.ts`, `JudoAxiosService.ts`, `AccessServiceImpl.ts`, one `<Service>Impl.ts` per class and per relation one file named `serviceRelationName` + `Impl.ts`, under `data-axios/`. |

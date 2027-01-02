# AGENTS.md — `judo-ui-typescript-rest-axios/src/main/resources/data-axios`

Handlebars templates for the axios-based data layer: the base axios provider and service, the access service, and one implementation per class and per relation.

| File | Purpose |
| --- | --- |
| `accessServiceImpl.ts.hbs` | Generates `AccessServiceImpl`: `getPrincipal` (only with principal), `getMetaData`, `uploadFile`, `downloadFile`, and `findInstanceOf…` per listable collection access relation. `findInstanceOf…` catches every error and returns `undefined`. |
| `axiosProvider.ts.hbs` | Declares `JudoAxiosProviderInitData` and the `AxiosProvider` interface: `init`, `getAxios`, `getBasePath`, `getFilePath`. Output file is `AxiosProvider.ts`. |
| `classServiceImpl.ts.hbs` | Generates `<Class>ServiceImpl` with `getTemplate`, `refresh`, `delete`, `update`, `validateUpdate`, relation and operation methods. Class-level `getRangeOn…` reads `operation.input.target` without a guard. Export hard-codes the `'X-Judo-SignedIdentifier'` header. Comment `From: relation.isExportable` is debug text. |
| `judoAxiosProvider.ts.hbs` | Exports class `JudoAxiosProvider` and singleton `judoAxiosProvider`. `init` sets the axios `post` `Content-Type` default to `application/json`. Without a factory, `getBasePath` and `getFilePath` fall back to `'/<application.name>'`. `getAxios` throws before `init`. |
| `judoAxiosService.ts.hbs` | Exports abstract `JudoAxiosService` with the `axios` getter and path helpers `getBasePath`, `getPathForApp` (adds the model name) and `getPathForActor` (adds the actor root path). |
| `relationServiceImpl.ts.hbs` | Generates the implementation of one relation: `list`, `export`, `refresh`, `getRange`, create, update, set, add, remove and operations. Relation-level `remove` posts `selected`, the unserialized input, not `input`. Doc comments contain `From: relation.…` debug text. |

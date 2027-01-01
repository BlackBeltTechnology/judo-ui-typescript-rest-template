# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/common/security`

Shared TypeScript types for the security meta-data and token, emitted under `data-api/common/security`.

| File | Purpose |
| --- | --- |
| `JudoMetaData.ts.hbs` | Exports `JudoMetaData` with `security: Array<JudoMetaDataSecurity>`. |
| `JudoMetaDataSecurity.ts.hbs` | Exports `JudoMetaDataSecurity`, all fields strings: OIDC endpoints and client data (`tokenEndpoint`, `clientId`, `openIdConfigurationUrl`, `authEndpoint`, `logoutEndpoint`, `issuer`) plus `name`, `defaultScopes`, `clientBaseUrl`. |
| `JudoToken.ts.hbs` | Exports `JudoToken` with `token: string`. |
| `index.ts.hbs` | Barrel file re-exporting the three interfaces above. |

# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/common/files`

Shared TypeScript types for file download and upload, emitted under `data-api/common/files`.

| File | Purpose |
| --- | --- |
| `JudoDownloadFile.ts.hbs` | Exports `JudoDownloadFile` with `file: Blob` and `filename: string`. |
| `JudoUploadData.ts.hbs` | Exports `JudoUploadData` with `files: Array<JudoUploadFile>` and `finished: string`. |
| `JudoUploadFile.ts.hbs` | Exports `JudoUploadFile`: `cType`, `field`, `id`, `name`, `token`, `url` as strings and `size` as `number`. |
| `index.ts.hbs` | Barrel file re-exporting the three interfaces above. |

# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/common`

Shared TypeScript sources emitted under `data-api/common`: base interfaces for stored objects, query customizer, seek, ordering and the serializer contract.

| File | Purpose |
| --- | --- |
| `JudoIdentifiable.ts.hbs` | Exports `JudoTechnicalIdentifiable` (`__identifier?`) and `JudoIdentifiable<T>` (`__signedIdentifier`). The type parameter `T` is not used in the body. |
| `JudoStored.ts.hbs` | Exports `JudoStored<T>`, extending `JudoIdentifiable<T>`, with optional backend meta-data: `__entityType`, `__updateable`, `__deleteable`, `__selected`, and `__version` as a number. |
| `OrderingType.ts.hbs` | Exports `OrderingType`: `attribute` name and optional `descending`. |
| `QueryCustomizer.ts.hbs` | Exports `QueryCustomizer<T>` with `_mask`, `_seek`, `_orderBy`, `_identifier`, and `CommandQueryCustomizer`, which picks only `_mask`. |
| `Seek.ts.hbs` | Exports `Seek<T>` with optional `lastItem`, `limit` and `reverse`. |
| `Serializer.ts.hbs` | Exports `SerializerUtil` and `Serializer<T>`. `deserializeTimestamp` takes a `Date` while `deserializeDate` and `deserializeTime` take a `string`. |
| `index.ts.hbs` | Barrel file: re-exports the `errors`, `files`, `operations` and `security` folders and the files in this directory, including `utils`. |
| `utils.ts.hbs` | Exports `draftIdentifierPrefix` and `applyStoredMembers(result, instance)`, which copies meta-data. `__version` is copied when it is a number, in both directions: the server needs it to refuse an update of an outdated record. See change: JNG-6593. `__identifier` values starting with the draft prefix are skipped. |

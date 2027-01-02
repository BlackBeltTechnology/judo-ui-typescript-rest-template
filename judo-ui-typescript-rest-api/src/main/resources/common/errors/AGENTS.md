# AGENTS.md — `judo-ui-typescript-rest-api/src/main/resources/common/errors`

Shared TypeScript types for backend feedback messages, emitted under `data-api/common/errors`.

| File | Purpose |
| --- | --- |
| `FeedbackItem.ts.hbs` | Exports `FeedbackItem` with `code`, `level: FeedbackLevel` and `location`. |
| `FeedbackLevel.ts.hbs` | Exports `FeedbackLevel` as `'ERROR' \| 'WARNING '`. The `'WARNING '` literal has a trailing space, so a value typed as `'WARNING'` does not match. |
| `index.ts.hbs` | Barrel file re-exporting `FeedbackItem` and `FeedbackLevel`. |

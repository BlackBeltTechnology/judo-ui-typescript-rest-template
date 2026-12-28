import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // process.env.TZ cannot be changed in worker threads
        pool: 'forks',
    },
});

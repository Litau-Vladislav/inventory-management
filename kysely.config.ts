import { defineConfig } from 'kysely-ctl';
import { db } from './src/database/kysely';

export default defineConfig({
  kysely: db,

  migrations: {
    migrationFolder: 'src/database/migrations',
  },
});
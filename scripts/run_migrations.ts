// scripts/run-migrations.ts
import { Pool } from 'pg';
import { Kysely, PostgresDialect } from 'kysely';
import * as dotenv from 'dotenv';
import { up as createTablesUp } from '../src/database/migrations/create_tables';

dotenv.config();

async function runMigrations() {
  const db = new Kysely<any>({
    dialect: new PostgresDialect({
      pool: new Pool({
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT),
        max: 10,
      }),
    }),
  });

  try {
    console.log('Running migrations...');
    await createTablesUp(db);
    console.log('Migrations completed successfully.');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await db.destroy();
  }
}

runMigrations();
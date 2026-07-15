import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { DB } from './database.types';
import * as dotenv from 'dotenv';

// Загружаем переменные окружения из .env
dotenv.config();

// Создаём пул соединений с параметрами из окружения
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'inventory_db',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  port: Number(process.env.DB_PORT) || 5432,
  max: 10,
});

// Экспортируем готовый экземпляр Kysely
export const db = new Kysely<DB>({
  dialect: new PostgresDialect({ pool }),
});
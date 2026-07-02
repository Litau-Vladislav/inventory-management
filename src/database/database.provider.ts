import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { Database } from './database.types.js';

export const KYSELY_CONNECTION = 'KYSELY_CONNECTION';

export const databaseProvider: Provider = {
  provide: KYSELY_CONNECTION,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    return new Kysely<Database>({
      dialect: new PostgresDialect({
        pool: new Pool({
          host: configService.get<string>('DB_HOST', 'localhost'),
          database: configService.get<string>('DB_NAME', 'inventory_db'),
          user: configService.get<string>('DB_USER', 'user'),
          password: configService.get<string>('DB_PASSWORD', 'password'),
          port: configService.get<number>('DB_PORT', 5432),
          max: 10,
        }),
      }),
    });
  },
};
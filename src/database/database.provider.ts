import { Provider } from '@nestjs/common';
import { Kysely } from 'kysely';
import { db } from './kysely';

export const databaseProvider: Provider = {
  provide: Kysely,
  useValue: db,
};